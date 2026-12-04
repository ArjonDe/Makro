import "server-only";
import { prisma } from "./prisma";

export type ActivityType = "abschnitt" | "quiz" | "karten" | "pruefung" | "notiz" | "tutor" | "favorit";

export async function logActivity(userId: string, type: ActivityType, label: string, href: string) {
  try {
    await prisma.activity.create({ data: { userId, type, label, href } });
  } catch {
    // Aktivitäten sind nicht kritisch – Fehler nicht an den Nutzer weitergeben
  }
}
