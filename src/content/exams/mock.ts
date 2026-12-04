// Generator für 10 Probeklausuren im Stil der Altklausuren (90 Punkte, 90 Minuten).
// Deterministisch (Seed je Klausur): Zahlen ändern sich nur, wenn der Code geändert wird.
import type { ExamPaperContent, ExamTask } from "../types";
import { rfStatements, type RFStatement } from "../rfStatements";
import { field, islmpcArrowTask, md, mundellFlemingTask, numeric, open, rfTask, task } from "./blocks";

// ───────────── Zufall & Formatierung ─────────────
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type R = () => number;
const pick = <T,>(r: R, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
const int = (r: R, min: number, max: number, step = 1) => min + step * Math.floor(r() * (Math.floor((max - min) / step) + 1));
const round = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const de = (x: number, d = 2) => x.toLocaleString("de-DE", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const pct = (x: number, d = 2) => `${de(x * 100, d)}\\,\\%`;

// ───────────── T1: Wirtschaftskreislauf (25 P.) ─────────────
function tKreislauf(r: R, id: string, nr: string): ExamTask {
  for (;;) {
    const C = int(r, 1200, 2000, 50), I = int(r, 400, 700, 10), G = int(r, 450, 700, 10);
    const NX = int(r, 200, 600, 50), IM = int(r, 800, 1300, 50), X = NX + IM;
    const Tr = int(r, 400, 600, 50), D = int(r, 30, 300, 10), KI = int(r, 50, 400, 50);
    const S = I + D + NX, BIP = C + I + G + NX, T = G + Tr - D, KE = NX + KI;
    if (T <= 0 || T >= BIP) continue;
    const variant = r() < 0.5;
    return task(id, nr, "Wirtschaftskreislauf und Indikatoren", "indikatoren",
      md`Angaben (Mrd. €): Konsumausgaben ${de(C)}, Investitionen ${de(I)}, Staatsausgaben ${de(G)}, Exporte ${de(X)}, Nettoexporte ${de(NX)}, Transferzahlungen ${de(Tr)}, private Ersparnis ${de(S)}, Kapitalexporte ${de(KE)}. Unternehmen sind der einzige investierende Sektor und schütten Gewinne vollständig aus.`,
      [
        numeric(`${id}-a`, "(a)", "Bestimmen Sie die fehlenden Ströme des Wirtschaftskreislaufs.", 15, [
          field("bip", "BIP", BIP), field("im", "Importe", IM), field("t", "Steuern", T), field("d", "Haushaltsdefizit", D), field("ki", "Kapitalimporte", KI),
        ], md`1. $BIP = C + I + G + NX = ${de(C)} + ${de(I)} + ${de(G)} + ${de(NX)} = ${de(BIP)}$
2. $IM = X - NX = ${de(IM)}$
3. Haushalte: $BIP + Tr = C + S + T \Rightarrow T = ${de(BIP + Tr)} - ${de(C)} - ${de(S)} = ${de(T)}$
4. Staat: Defizit $= G + Tr - T = ${de(G + Tr)} - ${de(T)} = ${de(D)}$
5. Probe Vermögensänderung: $S = I + D + NX = ${de(I)} + ${de(D)} + ${de(NX)} = ${de(S)}$ ✓
6. Kapitalimporte $= ${de(KE)} - ${de(NX)} = ${de(KI)}$ (Nettokapitalexport = NX)`),
        variant
          ? open(`${id}-b`, "(b)", "Erklären Sie den Unterschied zwischen BIP und BNE und ordnen Sie zu: (i) Ein Grenzgänger aus Polen arbeitet in Frankfurt (Oder). (ii) Eine Kölnerin erhält Zinsen aus US-Staatsanleihen.", 10,
            md`BIP = Inlandskonzept (Ort der Produktion), BNE = Inländerkonzept (Wohnsitz der Einkommensbezieher); $BNE = BIP + \text{Saldo Primäreinkommen}$.
(i) Deutsches **BIP ↑**, polnisches **BNE ↑**. (ii) Deutsches **BNE ↑** (Primäreinkommen aus dem Ausland), deutsches BIP unverändert.`, ["Konzepte erklärt", "(i) korrekt", "(ii) korrekt"])
          : open(`${id}-b`, "(b)", "Nennen Sie zwei Unterschiede zwischen ILO- und BA-Methodik und ordnen Sie nach BA zu: (i) Rentnerin ohne Jobsuche, (ii) gemeldete Arbeitslose mit 10-h-Nebenjob, (iii) Werkstudent mit 20 h.", 10,
            md`Unterschiede: Datenquelle (Befragung vs. Registrierung); Stundengrenze (ILO ab 1 h erwerbstätig, BA bis unter 15 h arbeitslos); Suchkriterien.
(i) **Nicht-Erwerbsperson**; (ii) nach BA **arbeitslos** (unter 15 h, gemeldet) – nach ILO erwerbstätig; (iii) **erwerbstätig**.`, ["Zwei Unterschiede", "Zuordnungen korrekt"]),
      ]);
  }
}

// ───────────── T2: nominal/real/Deflator/Indizes (25 P.) ─────────────
function tNominalReal(r: R, id: string, nr: string): ExamTask {
  const q1 = [int(r, 10, 20), int(r, 15, 25), int(r, 20, 30)];
  const p1 = [int(r, 10, 16), int(r, 8, 14), int(r, 6, 12)];
  const q2 = [int(r, 8, 14), int(r, 6, 12), int(r, 5, 10)];
  const p2 = [int(r, 2, 5), int(r, 4, 8), int(r, 6, 10)];
  const nom = [0, 1, 2].map((t) => q1[t] * p1[t] + q2[t] * p2[t]);
  const real = [0, 1, 2].map((t) => q1[t] * p1[0] + q2[t] * p2[0]);
  const defl = [0, 1, 2].map((t) => round((nom[t] / real[t]) * 100));
  const pl = round((q1[0] * p1[2] + q2[0] * p2[2]) / nom[0], 4);
  const pp = round(nom[2] / real[2], 4);
  const yrs = [2024, 2025, 2026];
  return task(id, nr, "Nominales und reales BIP, Preisindizes", "indikatoren",
    md`Mengen und Preise zweier Güter:

| Jahr | Konsumgut Menge | Preis | Investitionsgut Menge | Preis |
|---|---|---|---|---|
${yrs.map((y, t) => `| ${y} | ${q1[t]} | ${p1[t]} | ${q2[t]} | ${p2[t]} |`).join("\n")}`,
    [
      numeric(`${id}-a`, "(a)", `Nominales BIP, reales BIP (Basis ${yrs[0]}) und BIP-Deflator je Jahr.`, 9, [
        ...yrs.map((y, t) => field(`n${t}`, `Nominal ${y}`, nom[t])),
        ...yrs.map((y, t) => field(`r${t}`, `Real ${y}`, real[t])),
        ...yrs.map((y, t) => field(`d${t}`, `Deflator ${y}`, defl[t], 0.02)),
      ], md`Nominal $\sum p_t q_t$: ${nom.map(de).join(" / ")}. Real $\sum p_0 q_t$: ${real.map(de).join(" / ")}. Deflator = nominal/real·100: ${defl.map((d) => de(d)).join(" / ")}.`),
      numeric(`${id}-b`, "(b)", `Laspeyres- und Paasche-Preisindex ${yrs[2]} zur Basis ${yrs[0]} (Faktor, 4 Dezimalstellen).`, 4, [field("pl", "Laspeyres", pl, 0.0001), field("pp", "Paasche", pp, 0.0001)],
        md`$P^L = \frac{${q1[0]}\cdot ${p1[2]} + ${q2[0]}\cdot ${p2[2]}}{${nom[0]}} = ${de(pl, 4)}$; $P^P = \frac{${nom[2]}}{${real[2]}} = ${de(pp, 4)}$ (= Deflator/100).`),
      open(`${id}-c`, "(c)", "Warum unterscheiden sich die beiden Indizes? Welcher eignet sich besser zur Messung der Lebenshaltungskosten?", 5,
        md`Laspeyres gewichtet mit **Basismengen**, Paasche mit **aktuellen Mengen**. Ändern sich die relativen Preise, weichen Haushalte auf billiger gewordene Güter aus (Substitution) – Laspeyres ${pl > pp ? "überschätzt" : "unterschätzt hier"} die Teuerung relativ zu Paasche. Für Lebenshaltungskosten: **VPI (Laspeyres)**, da er den Konsumwarenkorb inkl. Importe abbildet.`, ["Gewichtung erklärt", "Substitution", "Begründete Wahl"]),
      open(`${id}-d`, "(d)", "Nennen Sie drei Gründe, warum das BIP kein perfekter Wohlstandsmaßstab ist, und ein Argument für seine Nutzung.", 7,
        md`Nichtmarktaktivitäten (Hausarbeit, Ehrenamt), Schattenwirtschaft, Umweltschäden, Verteilung, Freizeit. Dafür: objektiv, vergleichbar, verfügbar, korreliert mit Lebensqualität.`, ["Drei Gründe", "Ein Pro-Argument"]),
    ]);
}

// ───────────── T3: BIP-Entstehung/-Verteilung (15 P.) ─────────────
function tEntstehung(r: R, id: string, nr: string): ExamTask {
  const a = int(r, 20, 50, 5), b = int(r, 10, 30, 5), c = a + b + int(r, 40, 80, 5);
  const wa = a - int(r, 5, 15, 5), wb = b - int(r, 5, 5, 5), wc = c - a - b - int(r, 10, 20, 5);
  const ga = a - wa, gb = b - wb, gc = c - a - b - wc;
  return task(id, nr, "Bruttoinlandsprodukt: Entstehung und Verteilung", "indikatoren",
    md`Fabrik 1 und Fabrik 2 verkaufen ihre gesamte Produktion an Fabrik 3, deren Gut für den Endverbrauch bestimmt ist.

| | Fabrik 1 | Fabrik 2 | Fabrik 3 |
|---|---|---|---|
| Produktionswert | ${a} € | ${b} € | ${c} € |
| Vorleistungen | 0 € | 0 € | ${a} € + ${b} € |
| Löhne | ${wa} € | ${wb} € | ${wc} € |`,
    [
      numeric(`${id}-a`, "(a)", "BIP nach dem Endverbrauch-Ansatz.", 1, [field("bip", "BIP", c)], md`Endprodukt: ${c} €.`),
      numeric(`${id}-b`, "(b)", "BIP nach dem Mehrwert-Ansatz.", 4, [field("m3", "Mehrwert Fabrik 3", c - a - b), field("bip", "BIP", c)], md`$${a} + ${b} + (${c} - ${a + b}) = ${c}$.`),
      numeric(`${id}-c`, "(c)", "BIP von der Verteilungsseite.", 5, [field("l", "Löhne", wa + wb + wc), field("g", "Gewinne", ga + gb + gc), field("bip", "BIP", c)],
        md`Löhne $${wa} + ${wb} + ${wc} = ${wa + wb + wc}$; Gewinne $${ga} + ${gb} + ${gc} = ${ga + gb + gc}$; Summe ${c}.`),
      open(`${id}-d`, "(d)", "Beschreiben Sie die Verwendungsrechnung des BIP.", 5, md`$BIP = C + I + G + X - IM$; Importe werden abgezogen, weil sie in C, I, G enthalten, aber nicht im Inland produziert sind.`, ["Formel", "Komponenten", "Begründung Importe"]),
    ]);
}

// ───────────── T4: Gütermarkt & Haavelmo (15 P.) ─────────────
function tGuetermarkt(r: R, id: string, nr: string): ExamTask {
  const c1 = pick(r, [0.5, 0.6, 0.75, 0.8]), c0 = int(r, 20, 80, 10), I = int(r, 30, 100, 10), G = int(r, 50, 150, 10), d = pick(r, [5, 10, 20]);
  const m = 1 / (1 - c1), Y = round(m * (c0 + I + G - c1 * G));
  return task(id, nr, "Gütermarkt und Haavelmo-Theorem", "kurze-frist",
    md`$C = ${de(c0)} + ${de(c1)}(Y - T)$, $I = ${I}$, $G = T = ${G}$.`,
    [
      numeric(`${id}-a`, "(a)", "Gleichgewichtseinkommen.", 3, [field("y", "Y", Y)], md`$Y = \frac{1}{1 - ${de(c1)}}(${c0} + ${I} + ${G} - ${de(c1)}\cdot ${G}) = ${de(m)}\cdot ${de(c0 + I + G - c1 * G)} = ${de(Y)}$`),
      numeric(`${id}-b`, "(b)", `Steuerfinanzierte Erhöhung G = T = ${G + d}: neues Y und Begründung.`, 5, [field("y", "Y", round(Y + d)), field("dy", "ΔY", d)], md`Haavelmo: $\Delta Y = \Delta G = ${d}$, $Y = ${de(Y + d)}$ – $\frac{1}{1-c_1} - \frac{c_1}{1-c_1} = 1$.`),
      numeric(`${id}-c`, "(c)", `Stattdessen Steuersenkung auf T = ${G - d} bei ausgeglichenem Haushalt: neues Y.`, 4, [field("y", "Y", round(Y - d)), field("dy", "ΔY", -d)], md`$\Delta Y = \Delta G = -${d}$, $Y = ${de(Y - d)}$.`),
      open(`${id}-d`, "(d)", "Zwei Grenzen der Nachfragesteuerung durch Fiskalpolitik.", 3, md`Time Lags, Staatsverschuldung/Schuldenbremse, Vorsichtssparen, Importleck, Crowding-out.`, ["Grenze 1", "Grenze 2"]),
    ]);
}

// ───────────── T5: IS-LM mit Zinssteuerung (15 P.) ─────────────
function tISLM(r: R, id: string, nr: string): ExamTask {
  const c1 = pick(r, [0.5, 0.6, 0.75, 0.8]), c0 = int(r, 40, 100, 10), b0 = int(r, 100, 200, 10), b2 = pick(r, [500, 1000, 2000]), G = int(r, 80, 150, 10), G2 = G + int(r, 50, 150, 50);
  const m = 1 / (1 - c1), A = c0 - c1 * G + b0 + G;
  const Y = (i: number, g = G) => round(m * (c0 - c1 * G + b0 + g - b2 * i));
  return task(id, nr, "IS-LM-Modell mit Zinssteuerung", "kurze-frist",
    md`$C = ${c0} + ${de(c1)}(Y - T)$, $I = ${b0} - ${b2}i$, $G = T = ${G}$, $P = 1$. Die Zentralbank setzt $i = 10\,\%$.`,
    [
      numeric(`${id}-a`, "(a)", "IS-Kurve und Gleichgewichtsproduktion.", 5, [field("y", "Y", Y(0.1), 0.5)], md`IS: $Y = ${de(m)}\cdot(${de(A)} - ${b2}i) = ${de(round(m * A))} - ${de(round(m * b2))}i$; mit $i = 0{,}10$: $Y = ${de(Y(0.1))}$.`),
      numeric(`${id}-b`, "(b)", "Zinssenkung auf 5 %: neues Y und ΔY; verbale Wirkung.", 5, [field("y", "Y'", Y(0.05), 0.5), field("dy", "ΔY", round(Y(0.05) - Y(0.1)), 0.5)],
        md`$Y' = ${de(Y(0.05))}$, $\Delta Y = ${de(round(Y(0.05) - Y(0.1)))}$: LM nach unten → I ↑ → Multiplikator.`),
      numeric(`${id}-c`, "(c)", `Ausgangslage (a), kreditfinanzierte Erhöhung auf G = ${G2}: neues Y und ΔY.`, 5, [field("y", "Y''", Y(0.1, G2), 0.5), field("dy", "ΔY", round(m * (G2 - G)), 0.5)],
        md`$\Delta Y = \frac{1}{1 - ${de(c1)}}\cdot ${G2 - G} = ${de(round(m * (G2 - G)))}$ → $Y'' = ${de(Y(0.1, G2))}$; IS nach rechts, Zins konstant, kein Crowding-out kurzfristig.`),
    ]);
}

// ───────────── T6: Giralgeldschöpfung (10 P.) ─────────────
function tGiralgeld(r: R, id: string, nr: string): ExamTask {
  const D = int(r, 10000, 100000, 10000), c = pick(r, [0.02, 0.05, 0.1]), th = pick(r, [0.01, 0.02, 0.05]);
  const mult = 1 / (c + th * (1 - c)), M = round(D * mult), giro = round(M * (1 - c));
  const kA = round(D * (1 - th)), depB = round(kA * (1 - c));
  return task(id, nr, "Geldmarkt: Giralgeldschöpfung", "kurze-frist",
    md`Ein Kunde zahlt ${de(D)} € bei Bank A ein. Mindestreservesatz $\theta = ${de(th)}$, Bargeldquote $c = ${de(c)}$.`,
    [
      open(`${id}-a`, "(a)", "Erläutern Sie mit T-Konten die Kreditvergabe von Bank A und Bank B.", 6,
        md`Bank A: Mindestreserve ${de(D * th)} €, Überschussreserve = Kredit ${de(kA)} €. Davon ${de(kA * c)} € bar, ${de(depB)} € als Einlage bei Bank B. Bank B: Mindestreserve ${de(round(depB * th))} €, Kredit ${de(round(depB * (1 - th)))} € …`, ["T-Konto A", "T-Konto B", "Mechanismus"]),
      numeric(`${id}-b`, "(b)", "Geldschöpfungsmultiplikator und insgesamt geschöpftes Giralgeld.", 2, [field("m", "Multiplikator", round(mult), 0.01), field("g", "Giralgeld (€)", giro, 1, "€")],
        md`$1/(${de(c)} + ${de(th)}\cdot ${de(1 - c)}) = ${de(mult)}$; Geldmenge ${de(M)} €, davon Giralgeld $(1 - c)$: ${de(giro)} €.`),
      open(`${id}-c`, "(c)", "Wie wirkt eine höhere Bargeldquote auf die Geldschöpfung?", 2, md`Der Multiplikator sinkt: Mehr Geld verlässt den Bankenkreislauf und kann nicht weiterverliehen werden.`, ["Multiplikator sinkt mit Begründung"]),
    ]);
}

// ───────────── T7: WS-PS (15 P.) ─────────────
function tWSPS(r: R, id: string, nr: string): ExamTask {
  const alpha = pick(r, [4, 5]), z = pick(r, [0.1, 0.15, 0.2]), mu = pick(r, [0.2, 0.25]), L = pick(r, [40, 45, 50]), z2 = round(z - 0.05);
  const wp = round(1 / (1 + mu), 4), un = round((1 + z - 1 / (1 + mu)) / alpha, 4), yn = round(L * (1 - un), 2);
  const un2 = round((1 + z2 - 1 / (1 + mu)) / alpha, 4), yn2 = round(L * (1 - un2), 2);
  return task(id, nr, "Arbeitsmarkt: Lohn- und Preissetzung", "mittlere-frist",
    md`WS: $W = P^e(1 - ${alpha}u + ${de(z)})$, PS: $P = (1 + ${de(mu)})W$, Erwerbspersonen $L = ${L}$ Mio., $Y = N$.`,
    [
      numeric(`${id}-a`, "(a)", "Reallohn, natürliche Arbeitslosenquote (4 Dezimalstellen) und Produktionspotenzial.", 6, [field("wp", "W/P", wp, 0.0001), field("un", "u_n", un, 0.0001), field("yn", "Y_n (Mio.)", yn, 0.01)],
        md`$W/P = 1/${de(1 + mu)} = ${de(wp, 4)}$; $u_n = (1 + ${de(z)} - ${de(wp, 4)})/${alpha} = ${de(un, 4)}$; $Y_n = ${L}(1 - ${de(un, 4)}) = ${de(yn)}$.`),
      numeric(`${id}-b`, "(b)", `Arbeitsmarktreform senkt z auf ${de(z2)}. Neues u_n und Y_n.`, 4, [field("un", "u_n", un2, 0.0001), field("yn", "Y_n", yn2, 0.01)],
        md`$u_n' = ${de(un2, 4)}$, $Y_n' = ${de(yn2)}$ – WS verschiebt sich nach unten.`),
      open(`${id}-c`, "(c)", "Zeigen Sie die Reform grafisch im WS-PS-Diagramm und erläutern Sie, warum sie nicht gegen konjunkturelle Arbeitslosigkeit hilft.", 5,
        md`WS nach unten, PS unverändert → Schnittpunkt bei niedrigerem $u_n$. Die Reform senkt nur die **natürliche** Arbeitslosigkeit; konjunkturelle Arbeitslosigkeit ($u - u_n$) entsteht aus Nachfragemangel und erfordert Fiskal-/Geldpolitik.`, ["Grafik korrekt", "Unterscheidung natürlich/konjunkturell"], "wsps"),
    ]);
}

// ───────────── T8: Phillipskurve (15 P.) ─────────────
function tPhillips(r: R, id: string, nr: string): ExamTask {
  const alpha = pick(r, [0.4, 0.5]), mz = pick(r, [2, 2.5, 3]), pistar = 2, un = round(mz / alpha, 2), u = round(un - pick(r, [1, 1.5]), 2);
  const gap = round(mz - alpha * u, 2);
  const anchored = [1, 2, 3].map(() => round(pistar + gap, 2));
  const adaptive: number[] = [];
  let prev = pistar;
  for (let t = 0; t < 3; t++) { prev = round(prev + gap, 2); adaptive.push(prev); }
  return task(id, nr, "Phillipskurve: verankerte und adaptive Erwartungen", "mittlere-frist",
    md`$\pi_t = \pi_t^e + (\mu + z) - \alpha u_t$ mit $\mu + z = ${de(mz)}\,\%$, $\alpha = ${de(alpha)}$, Inflationsziel $\pi^* = 2\,\%$, $\pi_0 = 2\,\%$. Ab $t = 1$ sinkt die Arbeitslosenquote dauerhaft auf $u = ${de(u)}\,\%$.`,
    [
      numeric(`${id}-a`, "(a)", "Natürliche Arbeitslosenquote in %.", 3, [field("un", "u_n (%)", un, 0.01, "%")], md`$u_n = (\mu + z)/\alpha = ${de(mz)}/${de(alpha)} = ${de(un)}\,\%$`),
      numeric(`${id}-b`, "(b)", "Inflation in t = 1, 2, 3 bei fest verankerten Erwartungen (θ = 0).", 4, anchored.map((v, k) => field(`a${k}`, `π_${k + 1} (%)`, v, 0.01, "%")),
        md`$\pi_t = 2 + ${de(mz)} - ${de(alpha)}\cdot ${de(u)} = ${de(anchored[0])}\,\%$ in jedem Jahr – erhöht, aber stabil.`),
      numeric(`${id}-c`, "(c)", "Inflation in t = 1, 2, 3 bei adaptiven Erwartungen (θ = 1).", 4, adaptive.map((v, k) => field(`d${k}`, `π_${k + 1} (%)`, v, 0.01, "%")),
        md`$\pi_t = \pi_{t-1} + ${de(gap)}$: ${adaptive.map((v) => de(v)).join(" → ")} % – die Inflation beschleunigt sich.`),
      open(`${id}-d`, "(d)", "Interpretieren Sie den Unterschied und erklären Sie die NAIRU.", 4,
        md`Verankert: ursprüngliche Phillipskurve, Inflation bleibt um ${de(gap)} Pp über dem Ziel. Adaptiv: modifizierte Phillipskurve, Lohn-Preis-Spirale. **NAIRU:** die Quote, bei der die Inflation nicht steigt ($\Delta\pi = 0$), hier ${de(un)} %. Dauerhaft $u < u_n$ ist nur mit steigender Inflation möglich.`, ["Unterschied", "NAIRU definiert", "Bezug zu den Zahlen"], "phillips"),
    ]);
}

// ───────────── T11: Cobb-Douglas (15 P.) ─────────────
function tCobbDouglas(r: R, id: string, nr: string): ExamTask {
  const [K, N, N2] = pick(r, [[200, 50, 40], [100, 25, 20], [400, 100, 64], [180, 20, 45], [300, 75, 48]] as const);
  const A = pick(r, [2, 3, 4, 5]);
  const Y = round(A * Math.sqrt(K * N)), y = round(Y / N), Y2 = round(A * Math.sqrt(K * N2)), y2 = round(Y2 / N2);
  const Kn = round((Y / A) ** 2 / N2), An = round(Y / Math.sqrt(K * N2), 3);
  return task(id, nr, "Lange Frist: Cobb-Douglas-Produktionsfunktion", "lange-frist",
    md`$Y = A K^{\alpha} N^{1-\alpha}$ mit $A = ${A}$, $K = ${K}$, $N = ${N}$, $\alpha = 0{,}5$.`,
    [
      numeric(`${id}-a`, "(a)", "Y und y = Y/N.", 4, [field("y", "Y", Y), field("pk", "y", y)], md`$Y = ${A}\sqrt{${K}\cdot ${N}} = ${de(Y)}$, $y = ${de(y)}$.`),
      numeric(`${id}-b`, "(b)", `Die Erwerbstätigen ändern sich auf N = ${N2}. Neues Y und y.`, 4, [field("y", "Y", Y2), field("pk", "y", y2)], md`$Y = ${A}\sqrt{${K * N2}} = ${de(Y2)}$, $y = ${de(y2)}$ – y bewegt sich gegenläufig zu N (Kapitalintensität).`),
      numeric(`${id}-c`, "(c)", `Welches K bzw. welches A hält Y auf ${de(Y)}?`, 4, [field("k", "K", Kn, 0.01), field("a", "A", An, 0.001)], md`$K = (Y/A)^2/N = ${de(Kn)}$; $A = Y/\sqrt{K N} = ${de(An, 3)}$.`),
      open(`${id}-d`, "(d)", "Eine Maßnahme der neuen Wachstumstheorie.", 3, md`Humankapital, F&E, Institutionen – Wissen mit positiven externen Effekten, kein abnehmender Grenzertrag.`, ["Maßnahme", "Begründung"]),
    ]);
}

// ───────────── T12: Kaufkraftparität (10 P.) ─────────────
function tKKP(r: R, id: string, nr: string): ExamTask {
  const pa = [int(r, 20, 50, 10), int(r, 10, 30, 10)], qa = [int(r, 50, 150, 10), int(r, 100, 200, 10)];
  const pb = [int(r, 60, 150, 10), int(r, 30, 80, 10)], qb = [int(r, 40, 100, 10), int(r, 50, 120, 10)];
  const ex = pick(r, [4, 5, 6]);
  const A = pa[0] * qa[0] + pa[1] * qa[1], B = pb[0] * qb[0] + pb[1] * qb[1], Bm = round(B / ex), Bp = pa[0] * qb[0] + pa[1] * qb[1];
  return task(id, nr, "Kaufkraftparität", "lange-frist",
    md`| Land | Gut 1 Preis | Menge | Gut 2 Preis | Menge |
|---|---|---|---|---|
| Inland (€) | ${pa[0]} € | ${qa[0]} | ${pa[1]} € | ${qa[1]} |
| Ausland (LW) | ${pb[0]} | ${qb[0]} | ${pb[1]} | ${qb[1]} |

Marktwechselkurs: ${ex} LW/€.`,
    [
      numeric(`${id}-a`, "(a)", "BIP pro Kopf in Landeswährung.", 2, [field("a", "Inland (€)", A), field("b", "Ausland (LW)", B)], md`Inland ${de(A)} €, Ausland ${de(B)} LW.`),
      numeric(`${id}-b`, "(b)", "Auslandsanteil am Inlands-BIP pro Kopf zum Marktkurs (%).", 2, [field("m", "Anteil (%)", round((Bm / A) * 100), 0.01, "%")], md`${de(B)}/${ex} = ${de(Bm)} € → ${de((Bm / A) * 100)} %.`),
      numeric(`${id}-c`, "(c)", "Anteil zu KKP (Inlandspreise) in % und KKP-Kurs.", 3, [field("p", "Anteil (%)", round((Bp / A) * 100), 0.01, "%"), field("k", "KKP-Kurs", round(B / Bp, 4), 0.001)],
        md`Zu Inlandspreisen ${de(Bp)} € → ${de((Bp / A) * 100)} %; KKP-Kurs ${de(B)}/${de(Bp)} = ${de(B / Bp, 4)} LW/€.`),
      open(`${id}-d`, "(d)", "Bewerten Sie Markt- vs. KKP-Kurs für Wohlstandsvergleiche.", 3, md`Marktkurse ignorieren Preisniveauunterschiede bei nicht handelbaren Gütern; KKP misst Kaufkraft und ist für Wohlstandsvergleiche geeigneter.`, ["Markt", "KKP", "Fazit"]),
    ]);
}

// ───────────── T13: Zinsparität (10 P.) ─────────────
function tZinsparitaet(r: R, id: string, nr: string): ExamTask {
  const i = pick(r, [0.01, 0.02, 0.03]), ia = pick(r, [0.04, 0.05, 0.06]), we = pick(r, [1.1, 1.2, 1.25]), i2 = round(i + 0.02, 2);
  const W = round(((1 + i) / (1 + ia)) * we, 4), W2 = round(((1 + i2) / (1 + ia)) * we, 4);
  return task(id, nr, "Zinsparität und Wechselkurs", "offene-volkswirtschaft",
    md`Inlandszins $i = ${pct(i, 0)}$, Auslandszins $i^a = ${pct(ia, 0)}$, erwarteter Kurs $W^e_{t+1} = ${de(we)}$ $/€ (Mengennotierung).`,
    [
      numeric(`${id}-a`, "(a)", "Aktueller Wechselkurs W (4 Dezimalstellen).", 3, [field("w", "W", W, 0.0001)], md`$W = \frac{${de(1 + i)}}{${de(1 + ia)}}\cdot ${de(we)} = ${de(W, 4)}$`),
      open(`${id}-b`, "(b)", "Wird eine Auf- oder Abwertung des Euro erwartet? Begründen Sie.", 2, md`$W = ${de(W, 4)} < W^e = ${de(we)}$ → erwartete **Aufwertung**; sie gleicht den Zinsnachteil des Inlands aus.`, ["Aufwertung", "Begründung über Rendite"]),
      numeric(`${id}-c`, "(c)", `Der Inlandszins steigt auf ${pct(i2, 0)}. Neuer Kurs W.`, 3, [field("w", "W'", W2, 0.0001)], md`$W' = \frac{${de(1 + i2)}}{${de(1 + ia)}}\cdot ${de(we)} = ${de(W2, 4)}$ → sofortige Aufwertung.`),
      open(`${id}-d`, "(d)", "Erklären Sie den Arbitragemechanismus hinter der Zinsparität.", 2, md`Bei freiem Kapitalverkehr werden Anlagen so lange umgeschichtet, bis die erwarteten Renditen in gleicher Währung übereinstimmen.`, ["Arbitrage", "gleiche erwartete Rendite"]),
    ]);
}

// ───────────── T14: Wachstumszerlegung (10 P.) ─────────────
function tWachstum(r: R, id: string, nr: string): ExamTask {
  const alpha = pick(r, [0.3, 1 / 3, 0.4]), gk = pick(r, [0.9, 1.5, 2, 3]), gn = pick(r, [-0.45, -0.3, 0.5, 1]), ga = pick(r, [0.3, 0.5, 1]), gy2 = pick(r, [1.5, 2, 2.5]);
  const gy = round(alpha * gk + (1 - alpha) * gn + ga), ga2 = round(gy2 - alpha * gk - (1 - alpha) * gn);
  const a = alpha === 1 / 3 ? "1/3" : de(alpha);
  return task(id, nr, "Wachstumszerlegung", "lange-frist",
    md`Cobb-Douglas mit $\alpha = ${a}$. Kapitalstock wächst um ${de(gk)} %, Arbeitsvolumen um ${de(gn)} % pro Jahr.`,
    [
      numeric(`${id}-a`, "(a)", `TFP-Wachstum ${de(ga)} %. Wachstumsrate des BIP (%)?`, 4, [field("gy", "g_Y (%)", gy, 0.01, "%")], md`$g_Y = ${a}\cdot ${de(gk)} + (1 - ${a})\cdot(${de(gn)}) + ${de(ga)} = ${de(gy)}\,\%$`),
      numeric(`${id}-b`, "(b)", `Beobachtet wird g_Y = ${de(gy2)} %. Wie hoch ist das Solow-Residuum?`, 3, [field("ga", "g_A (%)", ga2, 0.01, "%")], md`$g_A = ${de(gy2)} - ${a}\cdot ${de(gk)} - (1 - ${a})\cdot(${de(gn)}) = ${de(ga2)}\,\%$`),
      open(`${id}-c`, "(c)", "Warum ist technischer Fortschritt die einzige Quelle dauerhaften Pro-Kopf-Wachstums?", 3, md`Abnehmende Grenzerträge des Kapitals → Kapitalakkumulation allein führt in einen Steady State; nur steigendes A verschiebt die Produktionsfunktion dauerhaft nach oben.`, ["abnehmende Grenzerträge", "Steady State", "A verschiebt Funktion"]),
    ]);
}

// ───────────── T15: Laspeyres/Paasche (10 P.) ─────────────
function tIndizes(r: R, id: string, nr: string): ExamTask {
  const p0 = [int(r, 2, 6), int(r, 5, 12)], p1 = [p0[0] + int(r, 1, 3), p0[1] + int(r, -2, 2)], q0 = [int(r, 10, 30, 5), int(r, 10, 30, 5)], q1 = [q0[0] - 5, q0[1] + 10];
  const pl = round((p1[0] * q0[0] + p1[1] * q0[1]) / (p0[0] * q0[0] + p0[1] * q0[1]), 4), pp = round((p1[0] * q1[0] + p1[1] * q1[1]) / (p0[0] * q1[0] + p0[1] * q1[1]), 4);
  return task(id, nr, "Preisindizes nach Laspeyres und Paasche", "indikatoren",
    md`| Gut | Preis Basisjahr | Menge Basisjahr | Preis Berichtsjahr | Menge Berichtsjahr |
|---|---|---|---|---|
| A | ${p0[0]} | ${q0[0]} | ${p1[0]} | ${q1[0]} |
| B | ${p0[1]} | ${q0[1]} | ${p1[1]} | ${q1[1]} |`,
    [
      numeric(`${id}-a`, "(a)", "Laspeyres- und Paasche-Index (4 Dezimalstellen).", 6, [field("pl", "P^L", pl, 0.0001), field("pp", "P^P", pp, 0.0001)],
        md`$P^L = \frac{${p1[0]}\cdot ${q0[0]} + ${p1[1]}\cdot ${q0[1]}}{${p0[0]}\cdot ${q0[0]} + ${p0[1]}\cdot ${q0[1]}} = ${de(pl, 4)}$; $P^P = \frac{${p1[0]}\cdot ${q1[0]} + ${p1[1]}\cdot ${q1[1]}}{${p0[0]}\cdot ${q1[0]} + ${p0[1]}\cdot ${q1[1]}} = ${de(pp, 4)}$`),
      open(`${id}-b`, "(b)", "Interpretieren Sie den Unterschied (Substitution).", 4, md`Gut A wurde relativ teurer und weniger gekauft, Gut B mehr. Paasche gewichtet mit den aktuellen Mengen und berücksichtigt diese Substitution; Laspeyres mit festem Korb überschätzt die Teuerung tendenziell.`, ["Substitution", "Gewichtung"]),
    ]);
}

// ───────────── T16: Arbeitsmarktquoten (10 P.) ─────────────
function tQuoten(r: R, id: string, nr: string): ExamTask {
  const akp = round(int(r, 500, 560) / 10, 1), L = round(akp - int(r, 50, 80) / 10, 1), U = round(int(r, 10, 25) / 10, 1), N2 = round(L - U - int(r, 15, 30) / 10, 1), L2 = round(L - int(r, 10, 20) / 10, 1);
  const eq = round(L / akp, 4), u = round(U / L, 4), u1 = round((L - N2) / L, 4), u2 = round((L2 - N2) / L2, 4);
  return task(id, nr, "Arbeitsmarktindikatoren", "indikatoren",
    md`Arbeitskräftepotenzial ${de(akp, 1)} Mio., Erwerbspersonen ${de(L, 1)} Mio., Erwerbslose ${de(U, 1)} Mio.`,
    [
      numeric(`${id}-a`, "(a)", "Erwerbsquote und Erwerbslosenquote (4 Dezimalstellen).", 4, [field("eq", "Erwerbsquote", eq, 0.0001), field("u", "u", u, 0.0001)], md`$${de(L, 1)}/${de(akp, 1)} = ${de(eq, 4)}$; $${de(U, 1)}/${de(L, 1)} = ${de(u, 4)}$`),
      numeric(`${id}-b`, "(b)", `Rezession: Erwerbstätige sinken auf ${de(N2, 1)} Mio. (i) L konstant, (ii) L sinkt auf ${de(L2, 1)} Mio. Erwerbslosenquoten?`, 4, [field("u1", "u (i)", u1, 0.0001), field("u2", "u (ii)", u2, 0.0001)], md`(i) $(${de(L, 1)} - ${de(N2, 1)})/${de(L, 1)} = ${de(u1, 4)}$; (ii) $(${de(L2, 1)} - ${de(N2, 1)})/${de(L2, 1)} = ${de(u2, 4)}$`),
      open(`${id}-c`, "(c)", "Welches Interpretationsproblem zeigt (ii)?", 2, md`**Entmutigte Arbeitnehmer** ziehen sich zurück → die Quote steigt weniger, obwohl die Lage gleich schlecht ist; u unterschätzt Unterbeschäftigung.`, ["Entmutigte Arbeitnehmer"]),
    ]);
}

// ───────────── T18: nominaler/realer Wechselkurs (10 P.) ─────────────
function tWechselkurs(r: R, id: string, nr: string): ExamTask {
  const price = pick(r, [30000, 40000, 50000, 60000]), w1 = pick(r, [1.2, 1.15, 1.25]), w2 = round(w1 - pick(r, [0.05, 0.1]), 2);
  const e1 = round(price / w1), e2 = round(price / w2), ch = round((w2 / w1 - 1) * 100), wr2 = round(w2 / w1, 4);
  return task(id, nr, "Nominaler und realer Wechselkurs", "offene-volkswirtschaft",
    md`Ein US-Auto kostet ${de(price)} $. Der Wechselkurs (Mengennotierung) fällt von ${de(w1)} auf ${de(w2)} $/€. Preisniveaus bleiben konstant; normieren Sie den realen Wechselkurs anfangs auf 1.`,
    [
      numeric(`${id}-a`, "(a)", "Preis des Autos in € vorher und nachher.", 4, [field("e1", "vorher (€)", e1, 0.01), field("e2", "nachher (€)", e2, 0.01)], md`${de(price)}/${de(w1)} = ${de(e1)} €; ${de(price)}/${de(w2)} = ${de(e2)} €.`),
      numeric(`${id}-b`, "(b)", "Prozentuale Veränderung des Euro-Kurses.", 2, [field("ch", "Veränderung (%)", ch, 0.01, "%")], md`$(${de(w2)}/${de(w1)} - 1)\cdot 100 = ${de(ch)}\,\%$ – Abwertung.`),
      numeric(`${id}-c`, "(c)", "Neuer realer Wechselkurs (4 Dezimalstellen).", 2, [field("wr", "W_r", wr2, 0.0001)], md`$W_r = ${de(wr2, 4)}$ – reale Abwertung.`),
      open(`${id}-d`, "(d)", "Folgen für die deutsche Exportwirtschaft?", 2, md`Deutsche Güter werden im Ausland relativ billiger → Exporte ↑, Importe ↓ → NX ↑ (bei Marshall-Lerner).`, ["Exporte ↑", "Marshall-Lerner"]),
    ]);
}

// ───────────── T19: Multiplikator offene VW (10 P.) ─────────────
function tOffenerMultiplikator(r: R, id: string, nr: string): ExamTask {
  const c1 = pick(r, [0.75, 0.8, 0.9]), im = pick(r, [0.1, 0.2, 0.3]), dG = pick(r, [10, 20, 50]);
  const mc = round(1 / (1 - c1), 4), mo = round(1 / (1 - c1 + im), 4);
  return task(id, nr, "Multiplikator in der offenen Volkswirtschaft", "offene-volkswirtschaft",
    md`$c_1 = ${de(c1)}$, keine Investitionsreaktion, marginale Importquote $im_1 = ${de(im)}$, realer Wechselkurs konstant.`,
    [
      numeric(`${id}-a`, "(a)", "Multiplikator geschlossen und offen.", 4, [field("mc", "geschlossen", mc, 0.001), field("mo", "offen", mo, 0.001)], md`$1/(1 - ${de(c1)}) = ${de(mc)}$; $1/(1 - ${de(c1)} + ${de(im)}) = ${de(mo)}$`),
      numeric(`${id}-b`, "(b)", `ΔG = ${dG}: ΔY und ΔNX in der offenen VW.`, 3, [field("dy", "ΔY", round(dG * mo), 0.01), field("dnx", "ΔNX", round(-im * dG * mo), 0.01)], md`$\Delta Y = ${de(dG * mo)}$; $\Delta NX = -${de(im)}\cdot\Delta Y = ${de(-im * dG * mo)}$`),
      open(`${id}-c`, "(c)", "Warum fordern Ökonomen in globalen Krisen koordinierte Fiskalpolitik?", 3, md`In großen offenen VW erhöhen die Importe des einen die Exporte des anderen (Rückwirkungen); koordinierte Expansion vergrößert den Multiplikator und vermeidet Trittbrettfahren (G20 2008/09).`, ["Importleck", "Rückwirkungen", "Koordination"]),
    ]);
}

// ───────────── R/F-Auswahl ─────────────
function pickRF(r: R, n: number): RFStatement[] {
  const pool = [...rfStatements];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  // Ausgewogen: max. 3 Aussagen je Kapitel, keine doppelten Formulierungen
  const out: RFStatement[] = [];
  const perChapter: Record<string, number> = {};
  const seen = new Set<string>();
  for (const s of pool) {
    if (out.length === n) break;
    if ((perChapter[s.chapter] ?? 0) >= 3 || seen.has(s.statement)) continue;
    perChapter[s.chapter] = (perChapter[s.chapter] ?? 0) + 1;
    seen.add(s.statement);
    out.push(s);
  }
  return out;
}

// ───────────── Zusammensetzung der 10 Probeklausuren ─────────────
type Gen = (r: R, id: string, nr: string) => ExamTask;
const T = {
  T1: tKreislauf, T2: tNominalReal, T3: tEntstehung, T4: tGuetermarkt, T5: tISLM, T6: tGiralgeld, T7: tWSPS, T8: tPhillips,
  T9f: ((_r, id, nr) => islmpcArrowTask(id, nr, "fiscal")) as Gen,
  T9m: ((_r, id, nr) => islmpcArrowTask(id, nr, "monetary")) as Gen,
  T9o: ((_r, id, nr) => islmpcArrowTask(id, nr, "oil")) as Gen,
  T10m: ((_r, id, nr) => { const t = mundellFlemingTask(id, nr, "money"); return { ...t, parts: t.parts.slice(0, 2), points: 15 }; }) as Gen,
  T10c: ((_r, id, nr) => { const t = mundellFlemingTask(id, nr, "money-contr"); return { ...t, parts: t.parts.slice(0, 2), points: 15 }; }) as Gen,
  T10f: ((_r, id, nr) => mundellFlemingTask(id, nr, "fiscal")) as Gen,
  T11: tCobbDouglas, T12: tKKP, T13: tZinsparitaet, T14: tWachstum, T15: tIndizes, T16: tQuoten, T18: tWechselkurs, T19: tOffenerMultiplikator,
} satisfies Record<string, Gen>;

const plans: { gens: (keyof typeof T)[]; rf: 15 | 20; focus: string }[] = [
  { gens: ["T1", "T4", "T9f", "T12", "T14"], rf: 15, focus: "Kreislauf, Haavelmo, IS-LM-PC Fiskalpolitik, KKP, Wachstumszerlegung" },
  { gens: ["T3", "T4", "T6", "T11", "T10m"], rf: 20, focus: "BIP-Entstehung, Gütermarkt, Giralgeld, Cobb-Douglas, Mundell-Fleming" },
  { gens: ["T2", "T5", "T9o", "T19", "T16"], rf: 15, focus: "Nominal/real, IS-LM, Ölpreisschock, offener Multiplikator, Arbeitsmarkt" },
  { gens: ["T1", "T5", "T9m", "T10c"], rf: 20, focus: "Kreislauf, IS-LM, expansive Geldpolitik, kontraktive Geldpolitik offen" },
  { gens: ["T3", "T4", "T7", "T8", "T13"], rf: 20, focus: "BIP, Gütermarkt, WS-PS, Phillipskurve, Zinsparität" },
  { gens: ["T16", "T15", "T6", "T5", "T9f", "T11"], rf: 15, focus: "Arbeitsmarkt, Preisindizes, Geldschöpfung, IS-LM, IS-LM-PC, Cobb-Douglas" },
  { gens: ["T1", "T4", "T8", "T12", "T13"], rf: 15, focus: "Kreislauf, Haavelmo, Phillipskurve, KKP, Zinsparität" },
  { gens: ["T2", "T6", "T7", "T14", "T10f"], rf: 15, focus: "Nominal/real, Geldschöpfung, WS-PS, Wachstum, Fiskalpolitik offen" },
  { gens: ["T3", "T16", "T4", "T9o", "T11"], rf: 20, focus: "BIP, Quoten, Haavelmo, Ölpreisschock, Cobb-Douglas" },
  { gens: ["T1", "T5", "T9f", "T19", "T12"], rf: 15, focus: "Kreislauf, IS-LM, IS-LM-PC, offener Multiplikator, KKP" },
];

export const mockExams: ExamPaperContent[] = plans.map((plan, k) => {
  const r = rng(20270201 + k * 7919);
  const slug = `probeklausur-${String(k + 1).padStart(2, "0")}`;
  const tasks: ExamTask[] = plan.gens.map((g, j) => T[g](r, `${slug}-a${j + 1}`, String(j + 1)));
  tasks.push(rfTask(`${slug}-rf`, String(tasks.length + 1), pickRF(r, 10), plan.rf === 20 ? 2 : 1.5));
  const total = tasks.reduce((s, t) => s + t.points, 0);
  if (Math.abs(total - 90) > 0.01) throw new Error(`${slug}: ${total} statt 90 Punkte`);
  return {
    slug,
    title: `Probeklausur ${k + 1}`,
    kind: "PROBEKLAUSUR" as const,
    description: `Schwerpunkte: ${plan.focus}. Aufbau, Schwierigkeit und Themenverteilung wie in den Altklausuren 2022–2025.`,
    durationMin: 90,
    maxPoints: 90,
    tasks,
  };
});
