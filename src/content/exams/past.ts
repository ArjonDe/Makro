// Die vier Altklausuren (SoSe 2022–2025) mit vollständigen Musterlösungen
import type { ExamPaperContent } from "../types";
import { rfStatements } from "../rfStatements";
import { field, islmpcFiscalTask, md, mundellFlemingTask, numeric, open, rfTask, task } from "./blocks";

const rfOf = (prefix: string) => rfStatements.filter((s) => s.id.startsWith(prefix) && s.id.length === 5);

const kreislaufSolution = (v: { C: number; I: number; G: number; X: number; NX: number; Tr: number; S: number; KE: number }) => {
  const BIP = v.C + v.I + v.G + v.NX;
  const IM = v.X - v.NX;
  const T = BIP + v.Tr - v.C - v.S;
  const D = v.G + v.Tr - T;
  const KI = v.KE - v.NX;
  return {
    BIP, IM, T, D, KI,
    text: md`**Rezept:** Für jeden Sektor gilt Zuflüsse = Abflüsse; zuerst Sektoren mit nur einer Unbekannten lösen.
1. **Unternehmen:** Einnahmen $C + I + G + X$, Ausgaben Importe und Faktoreinkommen. $BIP = C + I + G + NX = ${v.C} + ${v.I} + ${v.G} + ${v.NX} = ${BIP}$ (Löhne und Gewinne an Haushalte).
2. **Importe:** $IM = X - NX = ${v.X} - ${v.NX} = ${IM}$.
3. **Haushalte:** Zuflüsse $BIP + \text{Transfers} = ${BIP} + ${v.Tr}$; Abflüsse $C + S + T$ ⇒ $T = ${BIP + v.Tr} - ${v.C} - ${v.S} = ${T}$.
4. **Staat:** Ausgaben $G + \text{Transfers} = ${v.G + v.Tr}$, Einnahmen $T = ${T}$ ⇒ **Defizit** $= ${D}$ (Kreditaufnahme bei der Vermögensänderung).
5. **Vermögensänderung:** $S = I + \text{Defizit} + \text{Nettokapitalexport}$: $${v.S} = ${v.I} + ${D} + ${v.NX}$ ✓. Nettokapitalexport = NX = ${v.NX}.
6. **Kapitalimporte** $= \text{Kapitalexporte} - \text{Nettokapitalexport} = ${v.KE} - ${v.NX} = ${KI}$.`,
  };
};

const k23 = kreislaufSolution({ C: 1500, I: 450, G: 550, X: 1500, NX: 500, Tr: 500, S: 1000, KE: 600 });
const k25 = kreislaufSolution({ C: 1700, I: 520, G: 620, X: 1650, NX: 400, Tr: 550, S: 1200, KE: 800 });

const fiscalLimits = md`Zwei Grenzen (je mit kurzer Begründung), z. B.:
- **Wirkungsverzögerungen (Time Lags):** Erkennen, Beschließen und Wirken dauern – die Maßnahme kann prozyklisch wirken.
- **Staatsverschuldung / Schuldenbremse:** Defizite erhöhen die Schulden; rechtliche Grenzen (Schuldenbremse, Maastricht 3 %/60 %).
- **Verhalten der Haushalte:** Vorsichtssparen bzw. Erwartung künftiger Steuererhöhungen dämpft den Multiplikator.
- **Offene Volkswirtschaft:** Importleck verkleinert den Multiplikator.
- **Mittelfristig Crowding-out:** Zinsen steigen, private Investitionen werden verdrängt.`;

export const pastExams: ExamPaperContent[] = [
  // ═════════════════════════ 2022 ═════════════════════════
  {
    slug: "altklausur-2022",
    title: "Altklausur SoSe 2022",
    kind: "ALTKLAUSUR",
    year: 2022,
    description: "R/F (20 P.), nominales/reales BIP und Preisindizes (25 P.), IS-LM mit Geldmengensteuerung und offener VW (25 P.), Ölpreisschock im AS-AD-Modell (20 P.). Hinweis: Aufgabe 3 und 4 nutzen ältere Modellvarianten (steigende LM, AS-AD); die Lösungen verbinden sie mit dem aktuellen Stoff.",
    durationMin: 90,
    maxPoints: 90,
    tasks: [
      rfTask("k22-1", "1", rfOf("rf22"), 2),
      task("k22-2", "2", "Nominales und reales BIP, Preisindizes", "indikatoren",
        md`Konsumgüter und Investitionsgüter (Mengen in t, Preise in Mio. €):

| Jahr | Konsum Menge | Konsum Preis | Invest. Menge | Invest. Preis |
|---|---|---|---|---|
| 2019 | 15 | 14 | 12 | 3 |
| 2020 | 20 | 12 | 9 | 6 |
| 2021 | 25 | 10 | 6 | 8 |`,
        [
          numeric("k22-2a", "(a)", "Berechnen Sie nominales BIP, reales BIP (Festpreisbasis 2019) und BIP-Deflator für jedes Jahr.", 9, [
            field("n19", "Nominal 2019", 246), field("n20", "Nominal 2020", 294), field("n21", "Nominal 2021", 298),
            field("r19", "Real 2019", 246), field("r20", "Real 2020", 307), field("r21", "Real 2021", 368),
            field("d19", "Deflator 2019", 100), field("d20", "Deflator 2020", 95.77, 0.02), field("d21", "Deflator 2021", 80.98, 0.02),
          ], md`Nominal: $15\cdot 14 + 12\cdot 3 = 246$; $20\cdot 12 + 9\cdot 6 = 294$; $25\cdot 10 + 6\cdot 8 = 298$.
Real (Preise 2019): 246; $20\cdot 14 + 9\cdot 3 = 307$; $25\cdot 14 + 6\cdot 3 = 368$.
Deflator: $246/246 = 100$; $294/307\cdot 100 = 95{,}77$; $298/368\cdot 100 = 80{,}98$.`),
          numeric("k22-2b1", "(b)", "Berechnen Sie den VPI (Laspeyres) für 2021 zur Basis 2019 (als Faktor, 4 Dezimalstellen).", 3, [field("pl", "Laspeyres 2021", 1, 0.0001)],
            md`$P^L = \frac{15\cdot 10 + 12\cdot 8}{15\cdot 14 + 12\cdot 3} = \frac{246}{246} = 1{,}0000$ → Inflation 0 %.`),
          open("k22-2b2", "(b)", "Vergleichen Sie mit dem BIP-Deflator: Warum unterscheiden sich die Indizes? Welcher eignet sich besser zur Inflationsmessung?", 6,
            md`Laspeyres (VPI) nutzt die **Basismengen** 2019, der Deflator (Paasche) die **aktuellen Mengen** 2021. Das Konsumgut wurde billiger (14 → 10) und wird 2021 viel stärker nachgefragt (25 statt 15); Paasche gewichtet diese Preissenkung stärker (−19 %), Laspeyres hält am alten Korb fest (0 %).
**Eignung:** Für die Lebenshaltungskosten der Haushalte ist der **VPI** besser (Konsumgüter inkl. Importe, fester Warenkorb, monatlich verfügbar) – er überschätzt aber durch Substitution. Der Deflator erfasst alle Inlandsgüter, inkl. Investitionsgüter, aber keine Importe.`,
            ["Mengengewichtung Basis vs. aktuell erklärt", "Substitution (Konsumgut billiger, mehr Menge)", "Begründete Eignungsaussage"]),
          open("k22-2c", "(c)", "Nennen Sie drei Bereiche, die vom BIP nicht erfasst werden, und ein Argument, warum es trotzdem häufig genutzt wird.", 7,
            md`Nicht erfasst: (1) **Nichtmarktaktivitäten** (Hausarbeit, Ehrenamt), (2) **Schattenwirtschaft**, (3) **Umweltschäden/Nachhaltigkeit** (Reparaturen erhöhen sogar das BIP), außerdem Freizeit und Einkommensverteilung.
Trotzdem genutzt: objektiv messbar, international vergleichbar, zeitnah verfügbar und stark **korreliert** mit Lebenserwartung, Bildung und Zufriedenheit.`,
            ["Drei Bereiche korrekt", "Ein Pro-Argument"]),
        ]),
      task("k22-3", "3", "IS-LM-Modell (Geldmengensteuerung) und offene Volkswirtschaft", "kurze-frist",
        md`$C = 60 + 0{,}5(Y - T)$, $I = 90 - 2.000i$, $M^d/P = 10Y - 20.000i$, $P = 1$.`,
        [
          numeric("k22-3a", "(a)", md`Geschlossene VW, $G = T = 20$, reales Geldangebot $M/P = 500$. Bestimmen Sie Zins und Einkommen im Gleichgewicht.`, 10, [
            field("i", "Zins i (in %)", 4.5, 0.01, "%"), field("y", "Einkommen Y", 140, 0.1),
          ], md`IS: $Y = 60 + 0{,}5Y - 10 + 90 - 2.000i + 20 \Rightarrow Y = 320 - 4.000i$.
LM: $500 = 10Y - 20.000i \Rightarrow Y = 50 + 2.000i$.
Gleichsetzen: $270 = 6.000i \Rightarrow i = 0{,}045 = 4{,}5\,\%$, $Y = 140$.`),
          numeric("k22-3b", "(b)", md`Kreditfinanzierte Erhöhung auf $G = 140$: neuer Zins, neues Einkommen, $\Delta Y$.`, 5, [
            field("i", "Zins i (in %)", 8.5, 0.01, "%"), field("y", "Einkommen Y", 220, 0.1), field("dy", "ΔY", 80, 0.1),
          ], md`IS: $0{,}5Y = 280 - 2.000i \Rightarrow Y = 560 - 4.000i$; mit LM: $510 = 6.000i \Rightarrow i = 8{,}5\,\%$, $Y = 220$, $\Delta Y = 80$. (Bei steigender LM steigt der Zins – teilweises Crowding-out.)`),
          numeric("k22-3c", "(c)", md`Offene VW mit $NX = -0{,}5W - 0{,}1Y$ und $W = W^e = 5$. Gleichgewicht vor und nach der Staatsausgabenerhöhung, $\Delta Y$.`, 7, [
            field("y0", "Y alt", 129.69, 0.05), field("i0", "i alt (in %)", 3.98, 0.01, "%"), field("y1", "Y neu", 204.69, 0.05), field("i1", "i neu (in %)", 7.73, 0.01, "%"), field("dy", "ΔY", 75, 0.05),
          ], md`$NX = -2{,}5 - 0{,}1Y$. Alt: $0{,}6Y = 157{,}5 - 2.000i$ → $Y = 262{,}5 - 3.333{,}33i$; mit LM: $212{,}5 = 5.333{,}33i$ → $i = 3{,}98\,\%$, $Y = 129{,}69$.
Neu ($G = 140$): $0{,}6Y = 277{,}5 - 2.000i$ → $Y = 462{,}5 - 3.333{,}33i$ → $i = 7{,}73\,\%$, $Y = 204{,}69$. $\Delta Y = 75$.`),
          open("k22-3c2", "(c)", "Erklären Sie, warum sich die Einkommensveränderung zwischen geschlossener und offener VW unterscheidet.", 3,
            md`In der offenen VW fließt ein Teil der zusätzlichen Nachfrage in **Importe** ($0{,}1Y$) – der Multiplikator ist kleiner (Importleck). Daher $\Delta Y = 75 < 80$.`, ["Importleck/kleinerer Multiplikator"]),
        ]),
      task("k22-4", "4", "Ölpreisanstieg (AS-AD-Modell)", "mittlere-frist",
        md`Eine Volkswirtschaft produziert das Produktionspotenzial $Y_n$. Der Ölpreis steigt. *(Die Klausur 2022 nutzte noch das AS-AD-Modell; heute wird derselbe Schock im IS-LM-PC-Modell analysiert.)*`,
        [
          open("k22-4a", "(a)", "Zeigen Sie grafisch, wie sich der Ölpreisanstieg auf WS-, PS-, IS-, LM-, AD- und AS-Kurve auswirkt.", 10,
            md`- **PS:** Ölpreis ↑ wirkt wie μ ↑ → $W/P = 1/(1+\mu)$ sinkt → PS nach **unten**; WS unverändert → $u_n$ ↑, $Y_n$ ↓.
- **AS:** verschiebt sich nach **oben/links** (höhere Kosten bei jedem Y; neues Potenzial $Y_n' < Y_n$).
- **IS, LM, AD:** zunächst unverändert (in der AS-AD-Logik bewegt man sich entlang der AD; bei Geldmengensteuerung verschiebt das steigende P die LM nach oben).
- **Heute (IS-LM-PC):** $Y_n$ ↓, PC nach links; IS und LM bleiben zunächst.`,
            ["PS nach unten mit Begründung μ ↑", "u_n ↑ / Y_n ↓", "AS nach oben", "IS/LM/AD korrekt behandelt"], "islmpc-oil"),
          open("k22-4b", "(b)", "Erläutern Sie den Anpassungsprozess zum neuen mittelfristigen Gleichgewicht (Einkommen, Preisniveau, Zins).", 10,
            md`Kurzfristig: Preisniveau ↑, Produktion sinkt etwas (AS links, entlang AD). Mittelfristig erwarten Lohnsetzer höhere Preise → AS verschiebt sich weiter nach oben, bis $Y = Y_n'$. **Ergebnis:** Y ↓ (auf das niedrigere Potenzial), P ↑, i ↑ (reale Geldmenge sinkt bzw. Zentralbank erhöht den Zins). → **Stagflation**.
*Im IS-LM-PC-Modell:* kurzfristig π ↑ bei gleichem Y; mittelfristig Zentralbank erhöht r auf $r_n'$ → Y sinkt auf $Y_n'$, u steigt auf $u_n'$.`,
            ["Y sinkt auf neues Potenzial", "Preisniveau/Inflation steigt", "Zins steigt", "Stagflation genannt"]),
        ]),
    ],
  },

  // ═════════════════════════ 2023 ═════════════════════════
  {
    slug: "altklausur-2023",
    title: "Altklausur SoSe 2023",
    kind: "ALTKLAUSUR",
    year: 2023,
    description: "Wirtschaftskreislauf und BIP vs. BNE (25 P.), IS-LM mit Zinssteuerung (15 P.), IS-LM-PC mit Staatsausgabenerhöhung (20 P.), expansive Geldpolitik bei flexiblem/festem Wechselkurs (15 P.), R/F (15 P.).",
    durationMin: 90,
    maxPoints: 90,
    tasks: [
      task("k23-1", "1", "Makroökonomische Indikatoren: Wirtschaftskreislauf, BIP und BNE", "indikatoren",
        md`Angaben (Mrd. €): Konsumausgaben 1.500, Investitionen 450, Staatsausgaben 550, Exporte 1.500, Nettoexporte 500, Transferzahlungen 500, private Ersparnis 1.000, Kapitalexporte 600. Unternehmen sind der einzige investierende Sektor und schütten Gewinne zu 100 % aus.`,
        [
          numeric("k23-1a", "(a)", "Bestimmen Sie die fehlenden Ströme des Wirtschaftskreislaufs.", 15, [
            field("bip", "BIP (Faktoreinkommen an Haushalte)", k23.BIP), field("im", "Importe", k23.IM), field("t", "Steuern", k23.T),
            field("d", "Haushaltsdefizit (Kreditaufnahme Staat)", k23.D), field("ki", "Kapitalimporte", k23.KI),
          ], k23.text),
          open("k23-1b", "(b)", "Erklären Sie den Unterschied zwischen BIP und BNE.", 4,
            md`**BIP (Inlandskonzept):** Wert aller **im Inland** produzierten Endprodukte – egal von wem. **BNE (Inländerkonzept):** alle von **Inländern** erzielten Einkommen – egal wo. $BNE = BIP + \text{Saldo der Primäreinkommen}$.`, ["Inlandskonzept", "Inländerkonzept", "Verbindung über Primäreinkommen"]),
          open("k23-1c", "(c)", "Wie verändern sich BIP bzw. BNE: (i) Schweizer Pendler arbeitet bei einem deutschen PKW-Hersteller, (ii) Aachener Ingenieur arbeitet in Maastricht, (iii) Londoner Börsenhändler erhält Dividenden von Thyssenkrupp?", 6,
            md`(i) Deutsches **BIP ↑**, Schweizer **BNE ↑** (deutsches BNE nicht).
(ii) Niederländisches **BIP ↑**, deutsches **BNE ↑**.
(iii) Deutsches BIP unverändert (Gewinn entsteht im Inland, ist bereits im BIP); die Dividende fließt ins Ausland → **britisches BNE ↑**, deutsches BNE ↓ (Primäreinkommen an das Ausland).`,
            ["(i) korrekt", "(ii) korrekt", "(iii) korrekt"]),
        ]),
      task("k23-2", "2", "IS-LM-Modell mit Zinssteuerung", "kurze-frist",
        md`$C = 80 + 0{,}8(Y - T)$, $I = 150 - 1.000i$, $P = 1$, $G = T = 100$.`,
        [
          numeric("k23-2a", "(a)", "Die Zentralbank setzt i = 10 %. Berechnen Sie die Gleichgewichtsproduktion.", 5, [field("y", "Y", 750, 0.5)],
            md`IS: $Y = 80 + 0{,}8Y - 80 + 150 - 1.000i + 100 \Rightarrow 0{,}2Y = 250 - 1.000i \Rightarrow Y = 1.250 - 5.000i$. Mit $i = 0{,}10$: $Y = 750$.`),
          numeric("k23-2b", "(b)", "Zinssenkung auf 5 %: neue Produktion und Veränderung; beschreiben Sie die Wirkung verbal.", 5, [field("y", "Y'", 1000, 0.5), field("dy", "ΔY", 250, 0.5)],
            md`$Y' = 1.250 - 250 = 1.000$, $\Delta Y = 250$. LM nach unten → Investitionen ↑ (+50) → über den Multiplikator 5 steigt Y um 250.`),
          numeric("k23-2c", "(c)", "Ausgangslage (a), kreditfinanzierte Erhöhung von G auf 250: neue Produktion und Veränderung; Wirkung verbal.", 5, [field("y", "Y''", 1500, 0.5), field("dy", "ΔY", 750, 0.5)],
            md`$0{,}2Y = 400 - 1.000i$ → $Y = 2.000 - 5.000i$; bei $i = 10\,\%$: $Y'' = 1.500$, $\Delta Y = 750 = 5\cdot 150$. IS nach rechts; da die Zentralbank den Zins hält, wirkt der volle Multiplikator (kein Crowding-out in der kurzen Frist).`),
        ]),
      islmpcFiscalTask("k23-3", "3", [4, 2, 4, 4, 6]),
      { ...mundellFlemingTask("k23-4", "4", "money"), parts: mundellFlemingTask("k23-4", "4", "money").parts.slice(0, 2) },
      rfTask("k23-5", "5", rfOf("rf23"), 1.5),
    ].map((t) => ({ ...t, points: Math.round(t.parts.reduce((s, p) => s + p.points, 0) * 100) / 100 })),
  },

  // ═════════════════════════ 2024 ═════════════════════════
  {
    slug: "altklausur-2024",
    title: "Altklausur SoSe 2024",
    kind: "ALTKLAUSUR",
    year: 2024,
    description: "BIP nach Entstehung/Verteilung (15 P.), Gütermarkt/Haavelmo (15 P.), Giralgeldschöpfung (10 P.), Cobb-Douglas (15 P.), offene VW flexibel/fest (20 P.), R/F (15 P.).",
    durationMin: 90,
    maxPoints: 90,
    tasks: [
      task("k24-1", "1", "Bruttoinlandsprodukt", "indikatoren",
        md`Drei Fabriken: Gut 1 und Gut 2 werden vollständig an Fabrik 3 verkauft, Gut 3 ist für den Endverbrauch bestimmt.

| | Gut 1 | Gut 2 | Gut 3 |
|---|---|---|---|
| Produktionswert | 35 € | 15 € | 100 € |
| Vorleistungen | 0 € | 0 € | 35 € + 15 € |
| Löhne | 25 € | 10 € | 40 € |`,
        [
          numeric("k24-1a", "(a)", "BIP nach dem Endverbrauch-Ansatz.", 1, [field("bip", "BIP", 100)], md`Nur Gut 3 ist Endprodukt: BIP = 100 €.`),
          numeric("k24-1b", "(b)", "BIP nach dem Mehrwert-Ansatz (Mehrwerte je Fabrik).", 4, [field("m1", "Mehrwert 1", 35), field("m2", "Mehrwert 2", 15), field("m3", "Mehrwert 3", 50), field("bip", "BIP", 100)],
            md`$35 - 0 = 35$; $15 - 0 = 15$; $100 - 50 = 50$; Summe 100 €.`),
          numeric("k24-1c", "(c)", "BIP von der Verteilungsseite (Löhne und Gewinne).", 5, [field("l", "Löhne gesamt", 75), field("g", "Gewinne gesamt", 25), field("bip", "BIP", 100)],
            md`Gewinne = Mehrwert − Löhne: $35 - 25 = 10$, $15 - 10 = 5$, $50 - 40 = 10$ → 25. Löhne $25 + 10 + 40 = 75$. BIP = 100 €.`),
          open("k24-1d", "(d)", "Beschreiben Sie eine weitere Berechnungsart des BIP.", 5,
            md`**Verwendungsseite:** $BIP = C + I + G + X - IM$ – die Endnachfrage nach im Inland produzierten Gütern (Konsum, Investitionen inkl. Vorratsveränderungen, Staatskonsum, Exporte abzüglich Importe, die in den anderen Komponenten enthalten sind).`,
            ["Verwendungsrechnung benannt", "Komponenten erklärt", "Warum IM abgezogen wird"]),
        ]),
      task("k24-2", "2.1", "Gütermarkt", "kurze-frist",
        md`$C = 20 + 0{,}8(Y - T)$, $I = 30$, $G = 50$, $T = 50$.`,
        [
          numeric("k24-2a", "(a)", "Gleichgewichtseinkommen.", 3, [field("y", "Y", 300)], md`$0{,}2Y = 20 - 40 + 30 + 50 = 60 \Rightarrow Y = 300$`),
          numeric("k24-2b", "(b)", "Steuersenkung auf T = 45 bei ausgeglichenem Haushalt (G = 45). Neues Einkommen; begründen Sie verbal.", 5, [field("y", "Y", 295), field("dy", "ΔY", -5)],
            md`Haavelmo: $\Delta Y = \Delta G = -5$ → $Y = 295$. Rechnung: $-5\cdot 5 + (-5)\cdot(-4) = -25 + 20 = -5$. Die Ausgabenkürzung wirkt mit vollem Multiplikator, die Steuersenkung nur zu $c_1$ – per Saldo sinkt Y.`),
          numeric("k24-2c", "(c)", "Steuerfinanzierte Erhöhung G = T = 55. Neues Einkommen; Begründung.", 4, [field("y", "Y", 305), field("dy", "ΔY", 5)],
            md`$\Delta Y = \Delta G = +5$ → $Y = 305$ (Haushaltsmultiplikator 1).`),
          open("k24-2d", "(d)", "Beschreiben Sie zwei allgemeine Grenzen der Nachfragesteuerung durch Fiskalpolitik.", 3, fiscalLimits, ["Grenze 1 mit Begründung", "Grenze 2 mit Begründung"]),
        ]),
      task("k24-3", "2.2", "Geldmarkt: Giralgeldschöpfung", "kurze-frist",
        md`Bankkunde 1 zahlt 50.000 € bei Bank A ein. Mindestreserve θ und Bargeldabzüge c je 2 %. Bank A: Mindestreserve 1.000 €, Überschussreserve 49.000 €.`,
        [
          open("k24-3a", "(a)", "Erläutern Sie mit T-Konten die multiple Giralgeldschöpfung für zwei Geschäftsbanken.", 6,
            md`**Bank A:** vergibt Kredit über die Überschussreserve 49.000 €. Kreditnehmer hebt 2 % bar ab (980 €), 48.020 € landen als Sichteinlage bei **Bank B**.
**Bank B:** Aktiva: Mindestreserve $0{,}02\cdot 48.020 = 960{,}40$ €, Überschussreserve 47.059,60 € | Passiva: Sichteinlage 48.020 €. B vergibt Kredit 47.059,60 € → davon 2 % bar, Rest als Einlage bei Bank C … Jede Runde ist um den Faktor $(1-c)(1-\theta) = 0{,}9604$ kleiner.`,
            ["T-Konto Bank A", "T-Konto Bank B mit korrekten Zahlen", "Mechanismus Bargeldabfluss und Reserve"]),
          numeric("k24-3b", "(b)", "Wie hoch ist die insgesamt geschöpfte Menge an Giralgeld?", 2, [field("g", "Giralgeld (€)", 1237373.74, 1, "€")],
            md`Multiplikator $1/(c + \theta(1-c)) = 1/0{,}0396 = 25{,}25$ → Geldmenge $50.000\cdot 25{,}25 = 1.262.626{,}26$ €, davon Sichteinlagen $(1 - c)\cdot 1.262.626{,}26 = 1.237.373{,}74$ €.`),
          open("k24-3c", "(c)", "Kunde 1 hebt stattdessen 50.000 € als Bargeld ab. Effekt auf andere Banken und Kunden?", 2,
            md`Die Geldschöpfung läuft **rückwärts**: Bank A verliert Reserven und muss Kredite kürzen/nicht verlängern; andere Banken erhalten weniger Einlagen, das Kreditangebot sinkt mehrfach (multiple Kontraktion).`, ["Umkehrung der Geldschöpfung", "Kreditangebot sinkt"]),
        ]),
      task("k24-4", "3", "Lange Frist: Cobb-Douglas", "lange-frist",
        md`$Y = A K^{\alpha} N^{1-\alpha}$ bzw. $y = A(K/N)^{\alpha}$ mit $K = 200$, $N = 50$, $A = 3$, $\alpha = 0{,}5$.`,
        [
          numeric("k24-4a", "(a)", "Berechnen Sie Y und y.", 4, [field("y", "Y", 300), field("pk", "y", 6)], md`$Y = 3\sqrt{200\cdot 50} = 300$; $y = 300/50 = 6$.`),
          numeric("k24-4b", "(b)", "N sinkt durch Geburtenrückgang auf 40. Neues Y und y?", 4, [field("y", "Y", 268.33, 0.01), field("pk", "y", 6.71, 0.01)],
            md`$Y = 3\sqrt{8.000} = 268{,}33$ (sinkt); $y = 268{,}33/40 = 6{,}71$ (steigt – höhere Kapitalintensität).`),
          numeric("k24-4c", "(c)", "Zwei Politikmaßnahmen (neoklassisch), damit Y = 300 bleibt: nötiges K bzw. nötiges A.", 4, [field("k", "K", 250, 0.01), field("a", "A", 3.354, 0.001)],
            md`$300 = 3\sqrt{40K} \Rightarrow \sqrt{40K} = 100 \Rightarrow K = 250$ (Investitionsförderung). Oder $A = 300/\sqrt{8.000} = 3{,}354$ (technischer Fortschritt, +11,8 %).`),
          open("k24-4d", "(d)", "Beschreiben Sie eine weitere Maßnahme auf Basis der neuen Wachstumstheorie.", 3,
            md`Z. B. **Investitionen in Humankapital** (Bildung, Weiterbildung) oder **Forschung & Entwicklung**: Wissen hat positive externe Effekte und keinen abnehmenden Grenzertrag → dauerhaft höheres Wachstum. Ebenso: Institutionen stärken (Eigentumsrechte), Freihandel.`, ["Maßnahme benannt", "Begründung über endogenen Fortschritt"]),
        ]),
      mundellFlemingTask("k24-5", "4", "money"),
      rfTask("k24-6", "5", rfOf("rf24"), 1.5),
    ],
  },

  // ═════════════════════════ 2025 ═════════════════════════
  {
    slug: "altklausur-2025",
    title: "Altklausur SoSe 2025",
    kind: "ALTKLAUSUR",
    year: 2025,
    description: "Wirtschaftskreislauf, ILO vs. BA, Arbeitsmarktstatus (25 P.), Gütermarkt/Haavelmo (15 P.), IS-LM-PC (15 P.), Kaufkraftparität (10 P.), Wachstumsdynamik (10 P.), R/F (15 P.).",
    durationMin: 90,
    maxPoints: 90,
    tasks: [
      task("k25-1", "1", "Bruttoinlandsprodukt und Arbeitslosenquote", "indikatoren",
        md`Angaben (Mrd. €): Konsum 1.700, Investitionen 520, Staatsausgaben 620, Exporte 1.650, Nettoexporte 400, Transfers 550, private Ersparnis 1.200, Kapitalexporte 800. Unternehmen sind der einzige investierende Sektor und schütten Gewinne vollständig aus.`,
        [
          numeric("k25-1a", "(a)", "Bestimmen Sie die fehlenden Ströme des Wirtschaftskreislaufs.", 15, [
            field("bip", "BIP", k25.BIP), field("im", "Importe", k25.IM), field("t", "Steuern", k25.T), field("d", "Haushaltsdefizit", k25.D), field("ki", "Kapitalimporte", k25.KI),
          ], k25.text),
          open("k25-1b", "(b)", "Erklären Sie zwei Unterschiede zwischen ILO- und BA-Methodik.", 4,
            md`1. **Datenquelle:** ILO = Haushaltsbefragung (Arbeitskräfteerhebung); BA = Registrierung bei der Arbeitsagentur.
2. **Abgrenzung Erwerbstätigkeit:** ILO erwerbstätig ab **1 Wochenstunde**; BA arbeitslos auch bei Beschäftigung **unter 15 Stunden**.
3. **Suche/Verfügbarkeit:** ILO verlangt aktive Suche (4 Wochen) und Verfügbarkeit (2 Wochen); BA verlangt Meldung. → BA-Quote meist höher.`,
            ["Unterschied 1", "Unterschied 2"]),
          open("k25-1c", "(c)", "Ordnen Sie nach BA-Methodik zu: (i) Can, Vollzeitstudent ohne Job und ohne Suche; (ii) Max, 32 h befristet beschäftigt; (iii) Sara, seit 3 Monaten arbeitslos gemeldet, sucht aktiv; (iv) Amina, Auszubildende mit 40 h.", 6,
            md`(i) Can: **Nicht-Erwerbsperson** (erwerbsfähig, aber weder tätig noch suchend). (ii) Max: **Erwerbstätiger**. (iii) Sara: **Erwerbslose/Arbeitslose**. (iv) Amina: **Erwerbstätige** (Auszubildende zählen zu den Erwerbstätigen).`,
            ["(i)", "(ii)", "(iii)", "(iv)"]),
        ]),
      task("k25-2", "2", "Gütermarkt", "kurze-frist",
        md`$C = 30 + 0{,}6(Y - T)$, $I = 70$, $G = 100$, $T = 100$.`,
        [
          numeric("k25-2a", "(a)", "Gleichgewichtseinkommen.", 3, [field("y", "Y", 350)], md`$0{,}4Y = 30 - 60 + 70 + 100 = 140 \Rightarrow Y = 350$`),
          numeric("k25-2b", "(b)", "Steuerfinanzierte Erhöhung G = T = 110: Effekt und Begründung.", 5, [field("y", "Y", 360), field("dy", "ΔY", 10)],
            md`$\Delta Y = 2{,}5\cdot 10 - 1{,}5\cdot 10 = 10$ → $Y = 360$ (Haavelmo: Haushaltsmultiplikator 1).`),
          numeric("k25-2c", "(c)", "Stattdessen Steuersenkung auf T = 90 bei ausgeglichenem Haushalt (G = 90): Effekt und Begründung.", 4, [field("y", "Y", 340), field("dy", "ΔY", -10)],
            md`$\Delta Y = \Delta G = -10$ → $Y = 340$. Die Kürzung von G senkt die Nachfrage voll, die Steuersenkung erhöht den Konsum nur um $0{,}6\cdot 10$ in der ersten Runde.`),
          open("k25-2d", "(d)", "Zwei Grenzen direkter Nachfragesteuerung durch Fiskalpolitik.", 3, fiscalLimits, ["Grenze 1", "Grenze 2"]),
        ]),
      islmpcFiscalTask("k25-3", "3", [4, 2, 4, 2, 3]),
      task("k25-4", "4.1", "Kaufkraftparität", "lange-frist",
        md`| Land | Bekleidung Preis | Menge | Freizeit Preis | Menge |
|---|---|---|---|---|
| Spanien (€) | 40 € | 100 | 20 € | 200 |
| Polen (Zł) | 100 Zł | 80 | 50 Zł | 100 |`,
        [
          numeric("k25-4a", "(a)", "BIP pro Kopf in Landeswährung.", 2, [field("es", "Spanien (€)", 8000), field("pl", "Polen (Zł)", 13000)], md`Spanien $4.000 + 4.000 = 8.000$ €; Polen $8.000 + 5.000 = 13.000$ Zł.`),
          numeric("k25-4b", "(b)", "Marktwechselkurs 5 Zł/€: polnisches BIP pro Kopf als Anteil des spanischen (in %).", 2, [field("anteil", "Anteil (%)", 32.5, 0.01, "%")], md`$13.000/5 = 2.600$ € → $2.600/8.000 = 32{,}5\,\%$.`),
          numeric("k25-4c", "(c)", "KKP-Methode (spanische Preise): Anteil in % und PPP-Wechselkurs.", 3, [field("anteil", "Anteil (%)", 65, 0.01, "%"), field("ppp", "PPP-Kurs (Zł/€)", 2.5, 0.01)],
            md`$40\cdot 80 + 20\cdot 100 = 5.200$ € → 65 %. PPP-Kurs $= 13.000/5.200 = 2{,}5$ Zł/€.`),
          open("k25-4d", "(d)", "Bewerten Sie die Aussagekraft von Markt- bzw. PPP-Wechselkursen für Wohlstandsvergleiche.", 3,
            md`Marktkurse werden von Kapitalströmen, Spekulation und handelbaren Gütern bestimmt und berücksichtigen nicht, dass nicht handelbare Güter in ärmeren Ländern billiger sind → sie **unterschätzen** den Wohlstand Polens. PPP-Kurse vergleichen die **Kaufkraft** und sind für Wohlstandsvergleiche besser geeignet (aber aufwendig zu ermitteln, Warenkorbproblem).`,
            ["Schwäche Marktkurs", "Vorteil PPP", "Fazit"]),
        ]),
      task("k25-5", "4.2", "Wachstumsdynamik rund um die Welt", "lange-frist",
        md`| Region | BIP/Kopf 2022 (USD, PPP) | 1980–2000 | 2000–2010 | 2010–2022 |
|---|---|---|---|---|
| USA | 76.000 | 2,0 % | 1,8 % | 2,1 % |
| EU | 52.000 | 1,9 % | 2,0 % | 1,7 % |
| China | 23.000 | 6,5 % | 10,2 % | 6,0 % |
| Indien | 9.000 | 4,0 % | 6,8 % | 5,5 % |
| Lateinamerika | 17.000 | 1,5 % | 3,2 % | 2,0 % |
| Afrika | 6.500 | 0,8 % | 4,5 % | 3,0 % |`,
        [
          open("k25-5a", "(a)", "Beschreiben Sie die Entwicklung der Wachstumsraten in den drei Zeiträumen.", 3,
            md`Industrieländer (USA, EU) wachsen stabil um ≈ 2 %. China und Indien wachsen deutlich schneller, mit Spitze 2000–2010 (10,2 % bzw. 6,8 %) und leichter Abschwächung danach. Lateinamerika und Afrika beschleunigen 2000–2010 (Rohstoffboom), fallen danach wieder auf 2–3 % zurück; Afrika 1980–2000 mit nur 0,8 %.`, ["Industrieländer", "Asien", "Lateinamerika/Afrika"]),
          open("k25-5b", "(b)", "Findet eine Konvergenz zwischen Industrie- und Entwicklungsländern statt?", 3,
            md`**Teilweise (bedingte Konvergenz):** China und Indien holen deutlich auf (Wachstum weit über USA/EU). Afrika und Lateinamerika wuchsen nur 2000–2010 schneller, 1980–2000 sogar langsamer bzw. kaum schneller als die Industrieländer – keine durchgehende Konvergenz; der Abstand im Niveau bleibt groß (6.500 vs. 76.000).`, ["Asien holt auf", "Afrika/Lateinamerika nicht durchgehend", "bedingte Konvergenz"]),
          open("k25-5c", "(c)", "Erklären Sie mögliche Ursachen der unterschiedlichen Wachstumsraten (China, Indien, Lateinamerika, Afrika).", 4,
            md`**China/Indien:** hohe Investitionsquoten, Öffnung für Handel und Direktinvestitionen, Technologieimitation, niedrige Ausgangskapitalintensität (hohe Grenzerträge), Bildungsfortschritte. **Lateinamerika:** Rohstoffabhängigkeit, Schuldenkrisen, Inflation, Ungleichheit. **Afrika:** schwache Institutionen, Konflikte, Korruption, fehlende Infrastruktur und Humankapital, Rohstoffzyklen.`, ["Asien begründet", "Lateinamerika begründet", "Afrika begründet", "Bezug zur Wachstumstheorie"]),
        ]),
      rfTask("k25-6", "5", rfOf("rf25"), 1.5),
    ],
  },
];
