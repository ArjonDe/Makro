// Bausteine für Klausuraufgaben (Altklausuren und Probeklausuren)
import type { ArrowCell, ChapterSlug, ExamPart, ExamTask, NumericField } from "../types";
import type { RFStatement } from "../rfStatements";

export const md = String.raw;

export function field(key: string, label: string, answer: number, tolerance = 0.01, unit?: string): NumericField {
  return { key, label, answer, tolerance, unit };
}

export function numeric(id: string, label: string, prompt: string, points: number, fields: NumericField[], solution: string): ExamPart {
  return { id, label, prompt, points, kind: "numeric", fields, solution };
}

export function open(id: string, label: string, prompt: string, points: number, solution: string, rubric: string[], diagram?: string): ExamPart {
  return { id, label, prompt, points, kind: "open", solution, rubric, diagram };
}

export function choice(id: string, label: string, prompt: string, points: number, options: string[], correct: number, solution: string): ExamPart {
  return { id, label, prompt, points, kind: "mc", options, correct, solution };
}

type Arrow = ArrowCell["answer"];

/** Pfeiltabelle: rows × cols, answers zeilenweise als String, z. B. "↑↓↑––" */
export function arrows(id: string, label: string, prompt: string, points: number, rows: string[], cols: string[], answers: string[], solution: string, diagram?: string): ExamPart {
  const cells: ArrowCell[] = [];
  rows.forEach((row, r) => {
    Array.from(answers[r]).forEach((a, c) => {
      cells.push({ key: `${id}-${r}-${c}`, row, col: cols[c], answer: a as Arrow });
    });
  });
  return { id, label, prompt, points, kind: "arrows", arrows: { rows, cols, cells }, solution, diagram };
}

export function task(id: string, number: string, title: string, chapter: ChapterSlug, intro: string, parts: ExamPart[]): ExamTask {
  const points = Math.round(parts.reduce((s, p) => s + p.points, 0) * 100) / 100;
  return { id, number, title, chapter, points, intro, parts };
}

/** Richtig/Falsch-Block mit Begründung (automatisch bewertet wird die R/F-Entscheidung) */
export function rfTask(id: string, number: string, items: RFStatement[], pointsEach: number): ExamTask {
  const letters = "abcdefghij";
  return task(
    id,
    number,
    "Richtig oder falsch?",
    "indikatoren",
    `Kreuzen Sie für jede Aussage an, ob sie richtig oder falsch ist, und begründen Sie falsche Aussagen kurz. (je ${pointsEach.toString().replace(".", ",")} Punkte)`,
    items.map((s, i) => ({
      id: `${id}-${letters[i]}`,
      label: `(${letters[i]})`,
      prompt: s.statement,
      points: pointsEach,
      kind: "tf" as const,
      tf: s.answer,
      solution: `**${s.answer ? "Richtig" : "Falsch"}.** ${s.explanation}`,
    })),
  );
}

const COLS = ["Y", "u", "π", "r", "i"];

// ───────────── IS-LM-PC: dauerhafte Staatsausgabenerhöhung (Klausur 2023 A3, 2025 A3, Ü3.7) ─────────────
export function islmpcFiscalTask(id: string, number: string, pts: [number, number, number, number, number] = [4, 2, 4, 4, 6]): ExamTask {
  const [pa, pb, pc, pd, pe] = pts;
  return task(
    id,
    number,
    "IS-LM-PC-Modell: dauerhafte Erhöhung der Staatsausgaben",
    "mittlere-frist",
    md`Eine Volkswirtschaft produziert im Jahr $t$ das Produktionspotenzial $Y_n$ (Punkt A). Im Jahr $t+1$ erhöht die Regierung **dauerhaft** die Staatsausgaben $G$. Die Zentralbank hält den Leitzins zunächst konstant.`,
    [
      open(`${id}-a`, "(a)", md`Erläutern Sie grafisch und verbal, wie sich Produktion und Inflation im Jahr $t+1$ verändern.`, pa,
        md`**Grafik:** IS verschiebt sich nach rechts (IS → IS'). Bei konstantem Realzins (LM horizontal) steigt die Produktion von A nach B: $Y_{t+1} > Y_n$.
**PC:** Positive Produktionslücke → $\pi_{t+1} - \pi^e_{t+1} > 0$: Die Inflation steigt über die erwartete Inflation.
**Mechanismus:** $G$ ↑ → Nachfrage ↑ → Y ↑ (Multiplikator) → u < u_n → höhere Lohnforderungen → höhere Kosten → Preise steigen.`,
        ["IS nach rechts eingezeichnet", "Y steigt über Y_n bei konstantem r", "PC: π > πᵉ abgelesen", "Kausalkette Löhne → Preise"], "islmpc-fiscal"),
      open(`${id}-b`, "(b)", md`Fest verankerte Erwartungen ($\pi^e = \pi^*$): Wie verändern sich Produktion und Inflation in $t+2$ bis $t+3$ bei konstantem Leitzins?`, pb,
        md`Da $\pi^e = \pi^*$ konstant bleibt, bleibt auch $r = i - \pi^e$ konstant. Die Volkswirtschaft bleibt in B: $Y > Y_n$, die Inflation bleibt **auf dem erhöhten Niveau**, steigt aber **nicht weiter**.`,
        ["Erwartungen unverändert → r konstant", "Y bleibt über Y_n", "Inflation konstant erhöht"]),
      open(`${id}-c`, "(c)", md`Adaptive Erwartungen ($\pi^e_t = \pi_{t-1}$): Wie verändern sich Produktion und Inflation in $t+2$ bis $t+3$ bei konstantem Leitzins? (grafisch und verbal)`, pc,
        md`Die erwartete Inflation steigt jedes Jahr ($\pi^e_{t+2} = \pi_{t+1}$ …). Bei konstantem Nominalzins **sinkt der Realzins** $r = i - \pi^e$ → LM verschiebt sich nach unten → Investitionen ↑ → **Y steigt weiter** → die Produktionslücke wächst → die **Inflation steigt immer schneller** (Lohn-Preis-Spirale, akzelerierende Phillipskurve).`,
        ["πᵉ steigt mit Vorjahresinflation", "r = i − πᵉ sinkt → LM nach unten", "Y steigt weiter", "Inflation beschleunigt sich"], "islmpc-adaptive"),
      open(`${id}-d`, "(d)", md`Vergleichen Sie die Fälle (b) und (c). Welcher ist realistischer?`, pd,
        md`Bei verankerten Erwartungen bleibt die Inflation stabil erhöht, bei adaptiven beschleunigt sie sich. **Realistisch:** Seit den 1990ern sind die Erwartungen dank glaubwürdigem 2-%-Ziel weitgehend **verankert** (Euroraum 1999–2019). Bei anhaltend hoher Inflation (1970er, Gefahr 2021–2023) können sie sich jedoch lösen und adaptiv werden.`,
        ["Unterschied stabil vs. beschleunigend", "Begründete Einschätzung (Glaubwürdigkeit, Inflationsziel)", "Hinweis auf 1970er bzw. 2021–2023"]),
      open(`${id}-e`, "(e)", md`Die Zentralbank setzt in $t+4$ den Realzins so, dass die Wirtschaft zum Potenzial zurückkehrt und die Inflation auf das Ausgangsniveau sinkt. Wie unterscheidet sich ihre Politik in (b) und (c)?`, pe,
        md`**Verankert:** Es genügt, den Realzins auf den neuen natürlichen Zins $r_n'$ anzuheben (höher als vorher, weil G gestiegen ist). Dann $Y = Y_n$ und $\pi = \pi^*$ (Punkt C). Ergebnis: Crowding-out – gleiches Y, aber mehr G und weniger I.
**Adaptiv:** Die erwartete Inflation ist inzwischen hoch. Um sie zu senken, muss die Zentralbank den Realzins **vorübergehend über** $r_n'$ setzen → $Y < Y_n$ (**Rezession**, Punkt D) → die Inflation sinkt schrittweise; erst dann senkt sie den Zins auf $r_n'$.
**Fazit:** Verankerte Erwartungen machen die Inflationsbekämpfung billiger.

| | Y | u | π | r | i |
|---|---|---|---|---|---|
| Kurze Frist | ↑ | ↓ | ↑ | – | – |
| Mittel – verankert | – | – | – | ↑ | ↑ |
| Mittel – adaptiv | – | – | ↑ | ↑ | ↑ |`,
        ["Verankert: r auf r_n' (höher als vorher)", "Crowding-out erwähnt", "Adaptiv: r > r_n' nötig → Rezession", "Fazit: Verankerung senkt Kosten"], "islmpc-fiscal"),
    ],
  );
}

// ───────────── IS-LM-PC: Pfeiltabellen (Ü3.7–3.9) ─────────────
export function islmpcArrowTask(id: string, number: string, shock: "fiscal" | "monetary" | "oil"): ExamTask {
  const rows = ["Kurze Frist", "Mittlere Frist – verankert", "Mittlere Frist – adaptiv"];
  const conf = {
    fiscal: {
      title: "IS-LM-PC: expansive Fiskalpolitik",
      intro: md`Ausgangspunkt ist ein mittelfristiges Gleichgewicht mit $Y = Y_n$. Die Regierung erhöht **dauerhaft** die Staatsausgaben. Kurzfristig hält die Zentralbank den Leitzins konstant, mittelfristig stellt sie $Y = Y_n$ und $\pi = \pi^*$ wieder her.`,
      ans: ["↑↓↑––", "–––↑↑", "––↑↑↑"],
      sol: md`Kurzfristig IS rechts → Y ↑, u ↓, π ↑ (Zins konstant). Mittelfristig muss die Zentralbank den Zins auf den höheren natürlichen Zins $r_n'$ anheben → Y = Y_n, u = u_n. Verankert: π wieder = π*. Adaptiv: Am Ende der Anpassung ist die Inflation (bzw. der Nominalzins) gegenüber der Ausgangslage noch erhöht. **Crowding-out:** private Investitionen sinken.`,
      diagram: "islmpc-fiscal",
      verbal: md`Erläutern Sie, warum die Fiskalpolitik mittelfristig die Produktion nicht erhöht, und wie sich die Zusammensetzung der Nachfrage ändert.`,
      verbalSol: md`Mittelfristig bestimmt der Arbeitsmarkt $Y_n$. Weil die Zentralbank den Zins auf $r_n'$ erhöht, sinken die Investitionen um genau so viel, wie G gestiegen ist (**Crowding-out**): gleiche Produktion, mehr Staats-, weniger Investitionsnachfrage – ungünstig für das langfristige Wachstum (geringerer Kapitalstock).`,
    },
    monetary: {
      title: "IS-LM-PC: expansive Geldpolitik",
      intro: md`Ausgangspunkt ist ein mittelfristiges Gleichgewicht mit $Y = Y_n$. Die Zentralbank senkt den Leitzins. Mittelfristig kehrt sie zum natürlichen Zins zurück.`,
      ans: ["↑↓↑↓↓", "–––––", "––↑–↑"],
      sol: md`Kurzfristig LM nach unten → r ↓ → I ↑ → Y ↑, u ↓, π ↑. Mittelfristig Rückkehr zu $r_n$: Y = Y_n. Verankert: alles wie vorher. Adaptiv: höhere Inflation verbleibt, daher höherer Nominalzins $i = r_n + \pi^e$ bei gleichem Realzins. **Neutralität des Geldes.**`,
      diagram: "islmpc-monetary",
      verbal: md`Was versteht man unter der Neutralität des Geldes? Was kann Geldpolitik dauerhaft bewirken?`,
      verbalSol: md`Mittelfristig beeinflusst Geldpolitik nur nominale Größen (π, i), nicht reale (Y_n, u_n, r_n). Sie kann Y nur vorübergehend über Y_n heben. Dauerhaft weniger Arbeitslosigkeit erfordert Strukturreformen (z ↓, μ ↓).`,
    },
    oil: {
      title: "IS-LM-PC: Ölpreisschock",
      intro: md`Ausgangspunkt ist ein mittelfristiges Gleichgewicht. Der Ölpreis steigt **dauerhaft** stark an. Kurzfristig hält die Zentralbank den Leitzins konstant; mittelfristig stabilisiert sie Produktion und Inflation.`,
      ans: ["––↑––", "↓↑–↑↑", "↓↑↑↑↑"],
      sol: md`Ölpreis ↑ wirkt wie μ ↑: PS nach unten → u_n ↑ → $Y_n$ ↓ → PC nach links. Kurzfristig bleibt Y (Zins konstant) gleich, liegt aber über $Y_n'$ → π ↑. Mittelfristig erhöht die Zentralbank den Zins auf $r_n'$ → Y sinkt auf $Y_n'$, u steigt auf $u_n'$. Auf dem Weg: **Stagflation**. Adaptiv bleibt die Inflation erhöht.`,
      diagram: "islmpc-oil",
      verbal: md`Erläutern Sie das Dilemma der Zentralbank bei einem Angebotsschock.`,
      verbalSol: md`Hebt die Zentralbank den Zins, sinkt die Inflation, aber die Produktion sinkt weiter (Rezession). Hält sie den Zins niedrig, bleibt Y vorübergehend höher, aber die Inflation steigt und kann sich in den Erwartungen festsetzen (Lohn-Preis-Spirale). Entscheidend: verankerte vs. adaptive Erwartungen, temporärer vs. dauerhafter Schock.`,
    },
  }[shock];
  return task(id, number, conf.title, "mittlere-frist", conf.intro, [
    arrows(`${id}-a`, "(a)", "Füllen Sie die Pfeiltabelle aus (↑ steigt, ↓ sinkt, – unverändert gegenüber der Ausgangslage).", 9, rows, COLS, conf.ans, conf.sol, conf.diagram),
    open(`${id}-b`, "(b)", conf.verbal, 6, conf.verbalSol, ["Kernaussage korrekt", "Begründung über Modellmechanismus", "Fachbegriffe korrekt"]),
  ]);
}

// ───────────── Mundell-Fleming: Geld- oder Fiskalpolitik bei flexiblem vs. festem Kurs ─────────────
export function mundellFlemingTask(id: string, number: string, variant: "money" | "fiscal" | "money-contr"): ExamTask {
  if (variant === "fiscal") {
    return task(id, number, "Offene Volkswirtschaft: expansive Fiskalpolitik", "offene-volkswirtschaft",
      md`Betrachten Sie eine kleine offene Volkswirtschaft (IS-LM mit Zinsparität). Die Regierung erhöht die Staatsausgaben.`,
      [
        arrows(`${id}-a`, "(a)", "Flexibler Wechselkurs, Zentralbank hält den Zins konstant. Wie verändern sich i, W, Y und NX?", 6, ["Wirkung"], ["i", "W", "Y", "NX"], ["––↑↓"],
          md`IS nach rechts, Zins konstant → W unverändert (Zinsparität) → Y ↑ → Importe ↑ → **NX ↓**.`, "mf-fiscal"),
        open(`${id}-b`, "(b)", "Warum ist der Multiplikator kleiner als in der geschlossenen Volkswirtschaft?", 4,
          md`Ein Teil der zusätzlichen Nachfrage fließt in Importe (marginale Importquote $im_1$ im Nenner): $\Delta Y = \Delta G/(1 - c_1 - b_1 + im_1)$.`, ["Importleck", "Formel oder verbale Begründung"]),
        open(`${id}-c`, "(c)", "Wie wirkt die Fiskalpolitik bei festem Wechselkurs?", 5,
          md`Bei festem Kurs muss $i = i^a$ bleiben; der Zins bleibt ohnehin konstant → Fiskalpolitik ist **voll wirksam** (Y ↑, NX ↓). Sie ist das wichtigste Stabilisierungsinstrument, wenn die Geldpolitik gebunden ist.`, ["Fiskalpolitik wirksam", "Begründung i = iᵃ"]),
      ]);
  }
  const contr = variant === "money-contr";
  return task(id, number, contr ? "Offene Volkswirtschaft: kontraktive Geldpolitik" : "Offene Volkswirtschaft: expansive Geldpolitik bei flexiblem und festem Wechselkurs", "offene-volkswirtschaft",
    md`Betrachten Sie ${contr ? "kontraktive" : "expansive"} Geldpolitik in einer **kleinen offenen Volkswirtschaft** (IS-LM-Modell der offenen VW mit Zinsparität).`,
    [
      open(`${id}-a`, "(a)", md`Flexibler Wechselkurs: Zeigen Sie grafisch (IS-LM und Zinsparität) die kurzfristigen Auswirkungen auf Produktion, Wechselkurs und Nettoexporte und erläutern Sie verbal.`, 7.5,
        contr
          ? md`LM nach oben ($i_0 \to i_1$) → nach Zinsparität **Aufwertung** (W ↑). Zwei Kanäle: **Zinskanal** (I ↓) und **Wechselkurskanal** (W ↑ → NX ↓). Y sinkt deutlich (A → A'). NX: Aufwertung senkt NX, niedrigeres Y senkt Importe → **unbestimmt**.`
          : md`LM nach unten ($i_0 \to i_1$) → nach Zinsparität $W = \frac{1+i}{1+i^a}W^e$ **Abwertung** (W ↓). Zwei Kanäle: **Zinskanal** (I ↑) und **Wechselkurskanal** (W ↓ → Exporte ↑, Importe ↓ → NX ↑). Y steigt deutlich (A → A'). **NX:** Abwertung erhöht NX, höheres Y erhöht die Importe → Gesamteffekt **unbestimmt** (?).`,
        ["LM-Verschiebung korrekt", "Zinsparität: Wechselkurs korrekt", "Y-Wirkung über zwei Kanäle", "NX unbestimmt mit Begründung"], contr ? "mf-money-contr" : "mf-money-flex"),
      open(`${id}-b`, "(b)", md`Fester Wechselkurs: Zeigen Sie grafisch und verbal die kurzfristigen Auswirkungen auf Produktion, Wechselkurs und Nettoexporte.`, 7.5,
        md`Bei festem Kurs gilt $W = \bar W = W^e$ ⇒ **$i = i^a$**. Eine autonome Zinsänderung ist nicht möglich: Jeder Versuch erzeugt ${contr ? "Aufwertungs" : "Abwertungs"}druck, den die Zentralbank durch Devisenmarktinterventionen abwehren muss. **Ergebnis:** i, W, Y und NX **unverändert** – Geldpolitik ist wirkungslos, nur die Devisenreserven ändern sich.`,
        ["i = iᵃ begründet", "Geldpolitik wirkungslos", "Y, W, NX unverändert", "Devisenreserven"], "mf-money-fixed"),
      open(`${id}-c`, "(c)", "Nennen Sie je ein Land mit flexiblem und festem Wechselkurs sowie je einen Vor- und Nachteil flexibler Wechselkurse.", 5,
        md`**Flexibel:** USA, Euroraum, Japan, UK. **Fest:** Dänemark (Krone an Euro ±2,25 %), Hongkong (Currency Board), Bulgarien (bis 2025).
**Vorteil flexibel:** autonome Geldpolitik; Wechselkurs als Anpassungsventil bei Schocks. **Nachteil flexibel:** Wechselkursrisiko und -schwankungen erschweren Handel und Investitionen; Gefahr spekulativer Übertreibungen.`,
        ["Land flexibel", "Land fest", "Vorteil", "Nachteil"]),
    ]);
}
