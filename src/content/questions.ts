import type { ChapterSlug, DifficultyLevel, QuizQuestionEntry } from "./types";
import { rfStatements } from "./rfStatements";

function mc(id: string, chapter: ChapterSlug, difficulty: DifficultyLevel, prompt: string, options: string[], answer: number, explanation: string): QuizQuestionEntry {
  return { id, chapter, type: "MC", difficulty, prompt, options, answer, explanation };
}
function cloze(id: string, chapter: ChapterSlug, difficulty: DifficultyLevel, prompt: string, answers: string[], explanation: string): QuizQuestionEntry {
  return { id, chapter, type: "CLOZE", difficulty, prompt, answer: answers, explanation };
}
function calc(id: string, chapter: ChapterSlug, difficulty: DifficultyLevel, prompt: string, answer: number, tolerance: number, unit: string, explanation: string): QuizQuestionEntry {
  return { id, chapter, type: "CALC", difficulty, prompt, answer, tolerance, unit, explanation };
}

const K0 = "grundlagen" as const;
const K1 = "indikatoren" as const;
const K2 = "kurze-frist" as const;
const K3 = "mittlere-frist" as const;
const K4 = "lange-frist" as const;
const K5 = "offene-volkswirtschaft" as const;

const own: QuizQuestionEntry[] = [
  // ───────── K0 ─────────
  mc("q-k0-1", K0, "LEICHT", "Was bestimmt in der kurzen Frist die gesamtwirtschaftliche Produktion?", ["Das Produktionspotenzial", "Die gesamtwirtschaftliche Nachfrage", "Der technische Fortschritt", "Die Sparquote"], 1, "Kurzfristig sind Preise träge; Unternehmen produzieren, was nachgefragt wird."),
  mc("q-k0-2", K0, "MITTEL", "Welches Beispiel illustriert den Trugschluss der Verallgemeinerung?", ["Eine Bank vergibt Kredite", "Alle Kunden heben gleichzeitig ihr Geld ab", "Ein Haushalt spart 10 % seines Einkommens", "Die EZB senkt den Leitzins"], 1, "Was für einen Kunden unproblematisch ist (Abhebung), führt bei allen zum Bank Run."),
  mc("q-k0-3", K0, "MITTEL", "Welches Modell gehört zur mittleren Frist?", ["Solow-Modell", "Gütermarktmodell mit Multiplikator", "IS-LM-PC-Modell", "Kreislaufmodell"], 2, "Mittlere Frist: WS-PS, Phillipskurve, IS-LM-PC."),

  // ───────── K1 ─────────
  mc("q-k1-1", K1, "LEICHT", "Welche Größe gehört NICHT zum Staatskonsum G?", ["Lehrergehälter", "Kauf von Polizeifahrzeugen", "Kindergeld", "Bau eines Rathauses (als Staatsinvestition)"], 2, "Kindergeld ist eine Transferzahlung ohne Gegenleistung."),
  mc("q-k1-2", K1, "LEICHT", "Wie lautet die Verwendungsgleichung des BIP?", ["BIP = C + I + G", "BIP = C + I + G + X − IM", "BIP = C + S + T", "BIP = Löhne + Gewinne"], 1, "BIP = C + I + G + X − IM."),
  mc("q-k1-3", K1, "MITTEL", "Eine Person wohnt in Aachen und arbeitet in Maastricht. Ihr Lohn zählt …", ["zum deutschen BIP und BNE", "zum niederländischen BIP und zum deutschen BNE", "zum deutschen BIP und niederländischen BNE", "nur zum niederländischen BNE"], 1, "BIP: Ort der Produktion (NL). BNE: Einkommen der Inländer (DE)."),
  mc("q-k1-4", K1, "MITTEL", "Der Ölpreis steigt stark. Welcher Index steigt stärker?", ["BIP-Deflator", "VPI", "Beide gleich", "Keiner"], 1, "Öl ist (für Deutschland) ein Importgut – im VPI enthalten, nicht im Deflator."),
  mc("q-k1-5", K1, "SCHWER", "Konsumgut: Preis fällt, Menge steigt stark. Wie verhalten sich Laspeyres-Index und BIP-Deflator (Paasche)?", ["Laspeyres zeigt geringere Inflation", "Paasche zeigt geringere Inflation", "Beide identisch", "Kein Zusammenhang"], 1, "Paasche gewichtet das billiger gewordene Gut mit der aktuellen, größeren Menge stärker (Klausur 2022: Laspeyres 1,00, Deflator 0,81)."),
  mc("q-k1-6", K1, "MITTEL", "Eine Studentin arbeitet 8 Stunden pro Woche im Minijob und sucht keine weitere Stelle. Nach ILO ist sie …", ["erwerbslos", "erwerbstätig", "Nicht-Erwerbsperson", "unterbeschäftigt und erwerbslos"], 1, "ILO: erwerbstätig ab 1 Wochenstunde."),
  mc("q-k1-7", K1, "SCHWER", "Ein Arbeitsloser arbeitet 12 h/Woche und ist bei der Agentur gemeldet. Wie wird er gezählt?", ["ILO und BA: arbeitslos", "ILO: erwerbstätig, BA: arbeitslos", "ILO: arbeitslos, BA: erwerbstätig", "In beiden Konzepten erwerbstätig"], 1, "BA: unter 15 h gemeldet = arbeitslos; ILO: ab 1 h erwerbstätig."),
  cloze("q-k1-8", K1, "LEICHT", "Der Index mit festen Mengen der Basisperiode heißt ___-Index.", ["Laspeyres", "Laspeyres-Index"], "Laspeyres verwendet q₀."),
  cloze("q-k1-9", K1, "MITTEL", "Der Mehrwert einer Produktionsstufe ist Produktionswert minus ___.", ["Vorleistungen", "Vorleistung"], "Mehrwert = Produktionswert − Vorleistungen."),
  calc("q-k1-10", K1, "LEICHT", "Nominales BIP 2.200, reales BIP 2.000. Wie hoch ist der BIP-Deflator?", 110, 0.01, "", "De = 2.200/2.000·100 = 110."),
  calc("q-k1-11", K1, "MITTEL", "Ein Wert steigt in 4 Jahren (5 Beobachtungen) von 2.000 auf 2.350. Durchschnittliche jährliche Wachstumsrate (geometrisch)?", 4.11, 0.01, "%", "(2.350/2.000)^(1/4) − 1 = 4,11 %."),
  calc("q-k1-12", K1, "MITTEL", "Erwerbstätige 45,1 Mio., Erwerbslose 1,4 Mio. Wie hoch ist die Erwerbslosenquote (4 Dezimalstellen)?", 0.0301, 0.0001, "", "u = 1,4/46,5 = 0,0301."),
  calc("q-k1-13", K1, "SCHWER", "Klausur 2022: Konsumgut 2019: 15 t à 14, 2021: 25 t à 10; Investitionsgut 2019: 12 t à 3, 2021: 6 t à 8. BIP-Deflator 2021 (Basis 2019)?", 80.98, 0.02, "", "Nominal 2021 = 298, real = 25·14 + 6·3 = 368; 298/368·100 = 80,98."),
  calc("q-k1-14", K1, "SCHWER", "Klausur 2024: Fabrik 1 (Produktionswert 35) und Fabrik 2 (15) liefern ihre gesamte Produktion an Fabrik 3, die das Endprodukt für 100 verkauft. Wie hoch ist der Mehrwert von Fabrik 3?", 50, 0.01, "", "100 − (35 + 15) = 50; BIP = 35 + 15 + 50 = 100."),

  // ───────── K2 ─────────
  mc("q-k2-1", K2, "LEICHT", "Wie groß ist der einfache Multiplikator bei c₁ = 0,75?", ["0,75", "1,33", "4", "7,5"], 2, "1/(1 − 0,75) = 4."),
  mc("q-k2-2", K2, "MITTEL", "Was besagt das Haavelmo-Theorem?", ["ΔY = 0 bei ΔG = ΔT", "ΔY = ΔG bei ΔG = ΔT", "ΔY = −ΔT", "Steuersenkungen wirken stärker als Ausgaben"], 1, "Haushaltsmultiplikator = 1."),
  mc("q-k2-3", K2, "MITTEL", "Die EZB kauft Staatsanleihen. Was passiert?", ["Geldmenge ↓, Zins ↑", "Geldmenge ↑, Kurse ↑, Zins ↓", "Geldmenge ↑, Kurse ↓", "Keine Wirkung"], 1, "Offenmarktkauf weitet die Geldmenge aus, Kurse steigen, Rendite sinkt."),
  mc("q-k2-4", K2, "SCHWER", "Bargeldquote c = θ = 0,02. Geldschöpfungsmultiplikator?", ["50", "25,25", "49,5", "10"], 1, "1/(0,02 + 0,02·0,98) = 25,25."),
  mc("q-k2-5", K2, "MITTEL", "Wie verläuft die LM-Kurve bei Zinssteuerung?", ["fallend", "steigend", "horizontal", "vertikal"], 2, "Die Zentralbank setzt i = i₀."),
  mc("q-k2-6", K2, "SCHWER", "Welche Aussage zu einer Steuererhöhung im IS-LM-Modell mit Zinssteuerung ist richtig?", ["IS nach rechts, Y ↑", "IS nach links, Y ↓, i unverändert", "LM nach oben", "Y bleibt gleich"], 1, "Verfügbares Einkommen ↓, C ↓ → IS links; Zins bleibt beim Zielwert."),
  cloze("q-k2-7", K2, "LEICHT", "IS steht für Investment = ___.", ["Saving", "Sparen", "Ersparnis"], "I = S + (T − G)."),
  cloze("q-k2-8", K2, "MITTEL", "Die Opportunitätskosten der Geldhaltung sind der ___.", ["Zins", "Zinssatz", "Nominalzins"], "Wer Geld hält, verzichtet auf Zinsen."),
  calc("q-k2-9", K2, "LEICHT", "C = 30 + 0,6(Y − T), I = 70, G = T = 100. Gleichgewichtsproduktion Y?", 350, 0.01, "", "0,4Y = 30 − 60 + 70 + 100 = 140 → Y = 350 (Klausur 2025)."),
  calc("q-k2-10", K2, "MITTEL", "C = 20 + 0,8(Y − T), I = 30, G = T = 50. Um wie viel ändert sich Y, wenn G und T auf 45 sinken?", -5, 0.01, "", "Haavelmo: ΔY = ΔG = −5 (Y: 300 → 295, Klausur 2024)."),
  calc("q-k2-11", K2, "MITTEL", "C = 80 + 0,8(Y − T), I = 150 − 1.000i, G = T = 100, i = 5 %. Wie hoch ist Y?", 1000, 0.5, "", "IS: Y = 1.250 − 5.000i → 1.250 − 250 = 1.000 (Klausur 2023)."),
  calc("q-k2-12", K2, "SCHWER", "Ü2.9: C = 200 + 0,25(Y − T), I = 150 + 0,25Y − 1.000i, G = 250, T = 200, i = 5 %. Wie hoch sind die Investitionen I?", 350, 0.5, "", "IS: Y = 1.100 − 2.000·0,05 = 1.000; I = 150 + 250 − 50 = 350."),
  calc("q-k2-13", K2, "MITTEL", "Anleihe: Nennwert 110 €, Kurs 90 €. Effektivverzinsung in %?", 22.22, 0.01, "%", "(110 − 90)/90 = 22,22 %."),
  calc("q-k2-14", K2, "SCHWER", "Einlage 50.000 €, c = θ = 0,02. Wie hoch ist das insgesamt geschöpfte Giralgeld?", 1237373.74, 1, "€", "Multiplikator 25,25 → 1.262.626,26 €, davon (1 − c) als Giralgeld: 1.237.373,74 €."),

  // ───────── K3 ─────────
  mc("q-k3-1", K3, "LEICHT", "Ein Skilehrer ist im Sommer arbeitslos. Welche Art?", ["konjunkturell", "saisonal", "Mismatch", "institutionell"], 1, "Saisonale (Sockel-)Arbeitslosigkeit."),
  mc("q-k3-2", K3, "MITTEL", "Wie wirkt eine Erhöhung von z (z. B. Arbeitslosengeld) im WS-PS-Modell?", ["PS nach unten, u_n ↑", "WS nach oben, u_n ↑", "WS nach unten, u_n ↓", "Keine Wirkung auf u_n"], 1, "Höherer Reservationslohn → höhere Lohnforderungen bei jedem u."),
  mc("q-k3-3", K3, "MITTEL", "Welche Phillipskurve gilt bei θ = 1?", ["ursprüngliche", "modifizierte (akzelerierende)", "vertikale bei π = π*", "keine"], 1, "Adaptive Erwartungen: π_t − π_{t−1} = (μ + z) − αu_t."),
  mc("q-k3-4", K3, "SCHWER", "Expansive Fiskalpolitik, verankerte Erwartungen, mittlere Frist: Welche Pfeilkombination (Y, u, π, r, i) stimmt?", ["↑ ↓ ↑ – –", "– – – ↑ ↑", "– – ↑ ↑ ↑", "↓ ↑ – ↑ ↑"], 1, "Mittelfristig Y = Y_n, u = u_n, π = π*, Zentralbank hebt r auf r_n' (Crowding-out)."),
  mc("q-k3-5", K3, "SCHWER", "Ölpreisschock, kurze Frist (Zins unverändert): Wie verändern sich Y und π?", ["Y ↓, π ↓", "Y –, π ↑", "Y ↑, π ↑", "Y ↓, π –"], 1, "Y_n sinkt, Y bleibt zunächst gleich → Y > Y_n' → π > πᵉ."),
  mc("q-k3-6", K3, "MITTEL", "Was misst die NAIRU?", ["Inflationsziel der EZB", "Arbeitslosenquote bei konstanter Inflation", "Arbeitslosigkeit bei Vollbeschäftigung = 0", "Reallohn im Gleichgewicht"], 1, "Non-Accelerating Inflation Rate of Unemployment."),
  cloze("q-k3-7", K3, "LEICHT", "Fisher-Gleichung: r ≈ i − ___", ["πe", "π^e", "erwartete Inflation", "pi^e", "πᵉ"], "Realzins = Nominalzins minus erwartete Inflation."),
  cloze("q-k3-8", K3, "MITTEL", "Gleichzeitig hohe Inflation und stagnierende Produktion heißt ___.", ["Stagflation"], "Typische Folge eines Angebotsschocks."),
  calc("q-k3-9", K3, "MITTEL", "α = 5, z = 0,15, μ = 0,25. Natürliche Arbeitslosenquote (Dezimalzahl)?", 0.07, 0.0001, "", "(1,15 − 0,8)/5 = 0,07."),
  calc("q-k3-10", K3, "MITTEL", "L = 45 Mio., u_n = 0,07. Produktionspotenzial Y_n in Mio.?", 41.85, 0.01, "Mio.", "45·0,93 = 41,85."),
  calc("q-k3-11", K3, "LEICHT", "μ = 0,015, z = 0,005, α = 0,4. u_n in %?", 5, 0.01, "%", "0,02/0,4 = 5 %."),
  calc("q-k3-12", K3, "SCHWER", "Taylor-Regel: r_n = 0,5 %, π = 4 %, π* = 2 %, Produktionslücke 0. Zins in %?", 5.5, 0.01, "%", "0,5 + 4 + 0,5·2 + 0 = 5,5 %."),
  calc("q-k3-13", K3, "SCHWER", "Adaptive Erwartungen: π_{t−1} = 2 %, μ + z = 2 %, α = 0,4, u = 4 %. Inflation in t (in %)?", 2.4, 0.01, "%", "π = 2 + 2 − 1,6 = 2,4 %; im Folgejahr 2,8 %."),
  calc("q-k3-14", K3, "MITTEL", "Regressionsgerade Δπ = 1,05 − 0,24u. NAIRU in % (2 Dezimalstellen)?", 4.38, 0.01, "%", "1,05/0,24 = 4,375 ≈ 4,38 %."),

  // ───────── K4 ─────────
  mc("q-k4-1", K4, "LEICHT", "Womit sollte man den Lebensstandard international vergleichen?", ["BIP zu Marktkursen", "BIP pro Kopf in KKP", "Nominales BIP", "Exportquote"], 1, "KKP berücksichtigt unterschiedliche Preisniveaus."),
  mc("q-k4-2", K4, "MITTEL", "Was bestimmt im Solow-Modell die dauerhafte Wachstumsrate des BIP pro Kopf?", ["Sparquote", "Bevölkerungswachstum", "Technischer Fortschritt", "Staatsverschuldung"], 2, "Wegen abnehmender Grenzerträge nur der technische Fortschritt."),
  mc("q-k4-3", K4, "MITTEL", "Was ist das Solow-Residuum?", ["Wachstumsbeitrag des Kapitals", "Nicht durch K und N erklärtes Wachstum (TFP)", "Abschreibungen", "Sparquote"], 1, "g_A = g_Y − αg_K − (1 − α)g_N."),
  mc("q-k4-4", K4, "SCHWER", "N sinkt bei Cobb-Douglas (K, A konstant). Was passiert mit Y und y = Y/N?", ["Y ↓, y ↓", "Y ↓, y ↑", "Y ↑, y ↓", "Y –, y –"], 1, "Klausur 2024: Y 300 → 268,33, y 6 → 6,71 (Kapitalintensität steigt)."),
  cloze("q-k4-5", K4, "LEICHT", "Verdopplungszeit ≈ ___ / Wachstumsrate in %.", ["70"], "70er-Regel."),
  calc("q-k4-6", K4, "MITTEL", "Y = A·K^0,5·N^0,5 mit A = 3, K = 200, N = 50. Wie hoch ist Y?", 300, 0.01, "", "3·√10.000 = 300."),
  calc("q-k4-7", K4, "SCHWER", "A = 3, K = 200, N = 40, α = 0,5. Auf welchen Wert muss A steigen, damit Y = 300 bleibt (3 Dezimalstellen)?", 3.354, 0.001, "", "300/√8.000 = 3,354."),
  calc("q-k4-8", K4, "MITTEL", "α = 1/3, g_K = 0,9 %, g_N = −0,45 %, g_A = 0,3 %. Wachstumsrate g_Y in %?", 0.3, 0.01, "%", "0,3 − 0,3 + 0,3 = 0,3 %."),
  calc("q-k4-9", K4, "SCHWER", "Polen: 80 Einheiten Bekleidung, 100 Einheiten Freizeit; spanische Preise 40 € und 20 €; polnisches BIP 13.000 Zł. KKP-Kurs in Zł/€?", 2.5, 0.01, "Zł/€", "13.000/(40·80 + 20·100) = 13.000/5.200 = 2,5."),
  calc("q-k4-10", K4, "LEICHT", "Wie viele Jahre dauert ungefähr die Verdopplung bei 3,5 % Wachstum?", 20, 0.5, "Jahre", "70/3,5 = 20."),

  // ───────── K5 ─────────
  mc("q-k5-1", K5, "LEICHT", "Der Wechselkurs steigt in Mengennotierung von 1,10 auf 1,20 $/€. Das ist …", ["eine Abwertung des Euro", "eine Aufwertung des Euro", "eine reale Abwertung", "keine Veränderung"], 1, "Mehr Dollar je Euro = Aufwertung."),
  mc("q-k5-2", K5, "MITTEL", "Expansive Geldpolitik bei flexiblen Kursen: Welche Wirkung auf W?", ["W ↑", "W ↓ (Abwertung)", "W unverändert", "unbestimmt"], 1, "i ↓ → nach Zinsparität W ↓."),
  mc("q-k5-3", K5, "MITTEL", "Warum ist die Wirkung von NX bei expansiver Geldpolitik unbestimmt?", ["Weil i konstant bleibt", "Abwertung erhöht NX, höheres Y erhöht die Importe", "Weil W konstant ist", "Weil X nicht reagiert"], 1, "Zwei gegenläufige Effekte."),
  mc("q-k5-4", K5, "SCHWER", "Bei festem Wechselkurs versucht die Zentralbank, den Zins zu senken. Was passiert?", ["Y steigt stark", "Abwertungsdruck; sie muss Devisen verkaufen, i bleibt = iᵃ", "W steigt", "Fiskalpolitik wird wirkungslos"], 1, "Geldpolitik ist bei festen Kursen nicht autonom."),
  mc("q-k5-5", K5, "MITTEL", "Welche Teilbilanz erfasst Überweisungen von Gastarbeitern in ihre Heimat?", ["Handelsbilanz", "Primäreinkommen", "Sekundäreinkommen", "Kapitalbilanz"], 2, "Laufende Übertragungen ohne Gegenleistung."),
  cloze("q-k5-6", K5, "MITTEL", "Die Bedingung, dass eine reale Abwertung die Nettoexporte erhöht, heißt ___-Bedingung.", ["Marshall-Lerner", "Marshall Lerner", "Marshall-Lerner-Bedingung"], "Mengeneffekte überwiegen den Preiseffekt."),
  calc("q-k5-7", K5, "LEICHT", "Mengennotierung 0,6 $/€. Preisnotierung in €/$ (4 Dezimalstellen)?", 1.6667, 0.0001, "€/$", "1/0,6 = 1,6667."),
  calc("q-k5-8", K5, "MITTEL", "Big Mac: Inland 5 €, Ausland 6 $, W = 1,10 $/€. Realer Wechselkurs (2 Dezimalstellen)?", 0.92, 0.005, "", "5·1,10/6 = 0,9167 ≈ 0,92."),
  calc("q-k5-9", K5, "MITTEL", "i = 2 %, iᵃ = 5 %, Wᵉ = 1,25. Aktueller Wechselkurs W (4 Dezimalstellen)?", 1.2143, 0.0001, "$/€", "1,02/1,05·1,25 = 1,2143."),
  calc("q-k5-10", K5, "SCHWER", "c₁ = 0,8, b₁ = 0, im₁ = 0,3. Multiplikator der offenen Volkswirtschaft?", 2, 0.01, "", "1/(1 − 0,8 + 0,3) = 2."),
  calc("q-k5-11", K5, "MITTEL", "Ein Auto kostet 50.000 $. W = 1,20 $/€. Preis in €?", 41666.67, 0.01, "€", "50.000/1,20 = 41.666,67 €."),
];

/** Alle Quizfragen: eigene Fragen + R/F-Pool (Altklausuren und Ergänzungen) als TF-Fragen. */
export const quizQuestions: QuizQuestionEntry[] = [
  ...own,
  ...rfStatements.map<QuizQuestionEntry>((s) => ({
    id: `q-${s.id}`,
    chapter: s.chapter,
    type: "TF",
    difficulty: s.id.startsWith("rfx") ? "MITTEL" : "LEICHT",
    prompt: s.statement,
    answer: s.answer,
    explanation: `${s.explanation} (${s.source})`,
  })),
];
