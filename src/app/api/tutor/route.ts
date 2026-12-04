import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiUserId } from "@/lib/auth";
import { badRequest, parseBody, unauthorized } from "@/lib/api";
import { logActivity } from "@/lib/activity";
import { TUTOR_MODEL, contextBlock, extractiveAnswer, retrieve, toSources, tutorEnabled, tutorSystemPrompt } from "@/lib/tutor";

export const runtime = "nodejs";
export const maxDuration = 120;

const HISTORY_TURNS = 12;

/** Gesprächsverlauf laden */
export async function GET() {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const messages = await prisma.tutorMessage.findMany({ where: { userId }, orderBy: { createdAt: "asc" }, take: 200 });
  return NextResponse.json({ messages, aiEnabled: tutorEnabled() });
}

/** Verlauf löschen */
export async function DELETE() {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  await prisma.tutorMessage.deleteMany({ where: { userId } });
  return NextResponse.json({ ok: true });
}

const schema = z.object({ message: z.string().trim().min(1).max(4000) });

/**
 * Antwort als NDJSON-Stream: {type:"sources"} → {type:"text"}* → {type:"done"} | {type:"error"}
 */
export async function POST(req: Request) {
  const userId = await apiUserId();
  if (!userId) return unauthorized();
  const body = await parseBody(req, schema);
  if (!body) return badRequest("Bitte eine Frage eingeben.");

  const past = await prisma.tutorMessage.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: HISTORY_TURNS });
  past.reverse();
  const hits = await retrieve(body.message, past.filter((m) => m.role === "user").map((m) => m.content));
  const sources = toSources(hits);
  await prisma.tutorMessage.create({ data: { userId, role: "user", content: body.message } });
  await logActivity(userId, "tutor", `Tutor: ${body.message.slice(0, 60)}`, "/tutor");

  const encoder = new TextEncoder();
  const send = (controller: ReadableStreamDefaultController, obj: unknown) => controller.enqueue(encoder.encode(`${JSON.stringify(obj)}\n`));

  const stream = new ReadableStream({
    async start(controller) {
      send(controller, { type: "sources", sources });
      let answer = "";
      try {
        if (!tutorEnabled()) {
          answer = extractiveAnswer(body.message, hits);
          send(controller, { type: "text", text: answer });
        } else {
          const client = new Anthropic();
          // Verlauf: abwechselnd user/assistant, beginnend mit user
          const history: Anthropic.Beta.BetaMessageParam[] = [];
          for (const m of past) {
            const role = m.role === "assistant" ? "assistant" : "user";
            if (!history.length && role !== "user") continue;
            history.push({ role, content: m.content });
          }
          // Aktuelle Frage mit den abgerufenen Auszügen (veränderlicher Teil, nach dem gecachten Präfix)
          history.push({ role: "user", content: `${contextBlock(hits)}\n\n---\n\nFrage: ${body.message}` });

          const llm = client.beta.messages.stream({
            model: TUTOR_MODEL,
            max_tokens: 16000,
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            output_config: { effort: "medium" },
            system: [{ type: "text", text: tutorSystemPrompt(), cache_control: { type: "ephemeral", ttl: "1h" } }],
            messages: history,
          });
          for await (const event of llm) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              answer += event.delta.text;
              send(controller, { type: "text", text: event.delta.text });
            }
          }
          const final = await llm.finalMessage();
          if (final.stop_reason === "refusal") {
            const note = "\n\n_Diese Anfrage konnte nicht beantwortet werden. Bitte formuliere die Frage anders oder mit Bezug zur Vorlesung._";
            answer = answer ? answer + note : note.trim();
            send(controller, { type: "text", text: note });
          } else if (final.stop_reason === "max_tokens") {
            const note = "\n\n_(Antwort gekürzt – frag gern nach dem Rest.)_";
            answer += note;
            send(controller, { type: "text", text: note });
          }
        }
        await prisma.tutorMessage.create({ data: { userId, role: "assistant", content: answer || "–", sources: sources as unknown as Prisma.InputJsonValue } });
        send(controller, { type: "done" });
      } catch (err) {
        let message = "Der Tutor ist gerade nicht erreichbar. Bitte versuche es gleich noch einmal.";
        if (err instanceof Anthropic.AuthenticationError) message = "Der API-Schlüssel für den KI-Tutor ist ungültig (ANTHROPIC_API_KEY prüfen).";
        else if (err instanceof Anthropic.RateLimitError) message = "Zu viele Anfragen – bitte kurz warten und erneut fragen.";
        else if (err instanceof Anthropic.BadRequestError) message = `Anfrage abgelehnt: ${err.message}`;
        else if (err instanceof Anthropic.APIError) message = `KI-Dienst meldet Fehler ${err.status ?? ""}.`;
        console.error("Tutor-Fehler", err);
        // Teilantwort trotzdem sichern, damit der Verlauf konsistent bleibt
        await prisma.tutorMessage
          .create({ data: { userId, role: "assistant", content: answer ? `${answer}\n\n_${message}_` : `_${message}_`, sources: sources as unknown as Prisma.InputJsonValue } })
          .catch(() => {});
        send(controller, { type: "error", message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
}
