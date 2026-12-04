import type { ChapterSlug } from "./types";

export interface RFStatement {
  id: string;
  chapter: ChapterSlug;
  statement: string;
  answer: boolean;
  explanation: string;
  /** Herkunft: Altklausur oder eigene Ergänzung im Klausurstil */
  source: string;
}

function rf(id: string, chapter: ChapterSlug, answer: boolean, statement: string, explanation: string, source = "Ergänzung im Klausurstil"): RFStatement {
  return { id, chapter, statement, answer, explanation, source };
}

const K1 = "indikatoren" as const;
const K2 = "kurze-frist" as const;
const K3 = "mittlere-frist" as const;
const K4 = "lange-frist" as const;
const K5 = "offene-volkswirtschaft" as const;

/** Richtig/Falsch-Pool: alle 40 Original-Aussagen der Altklausuren 2022–2025 plus Ergänzungen. */
export const rfStatements: RFStatement[] = [
  // ───── Klausur 2022 ─────
  rf("rf22a", K1, false, "Das nominale Bruttoinlandsprodukt Deutschlands im Jahr 2021 betrug 3,57 Millionen Euro.", "Falsch: Es betrug 3,57 **Billionen** Euro.", "Klausur 2022, 1a"),
  rf("rf22b", K1, true, "Das Gesetz von Okun besagt, dass die Arbeitslosenquote ansteigt, wenn die Wachstumsrate des Bruttoinlandsprodukts niedrig ist.", "Richtig: Δu = 0,12 − 0,21·g_Y; bei Wachstum unter ca. 0,6 % steigt die Arbeitslosenquote.", "Klausur 2022, 1b"),
  rf("rf22c", K2, false, "Ein Anstieg der Staatsausgaben um eine Einheit erhöht im Gleichgewicht die Produktion um eine Einheit.", "Falsch: Die Produktion steigt um den Multiplikator 1/(1 − c₁) > 1.", "Klausur 2022, 1c"),
  rf("rf22d", K2, false, "Geldpolitik betrifft Entscheidungen über die Höhe von Staatsausgaben und Steuern.", "Falsch: Das ist Fiskalpolitik. Geldpolitik betrifft Zinsen bzw. Geldmenge (Zentralbank).", "Klausur 2022, 1d"),
  rf("rf22e", K2, true, "Die Zentralbank kann das Geldangebot reduzieren, indem sie Wertpapiere auf dem Wertpapiermarkt verkauft.", "Richtig: Beim Verkauf fließt Zentralbankgeld zurück, die Geldmenge sinkt, der Zins steigt.", "Klausur 2022, 1e"),
  rf("rf22f", K3, true, "Es kann im Eigeninteresse der Arbeitgeber liegen, den Arbeitnehmern Löhne über ihrem Reservationslohn zu zahlen.", "Richtig: Effizienzlöhne erhöhen Motivation und Produktivität und senken die Fluktuation.", "Klausur 2022, 1f"),
  rf("rf22g", K3, true, "Mittelfristig ist Geld neutral. Dies bedeutet jedoch nicht, dass Geldpolitik nicht zur Beeinflussung der Produktion verwendet werden kann.", "Richtig: Kurzfristig beeinflusst Geldpolitik Y; mittelfristig nur nominale Größen.", "Klausur 2022, 1g"),
  rf("rf22h", K5, true, "Wenn der USD/EUR-Wechselkurs in Mengennotierung 1,03 beträgt, dann ist ein Euro 1,03 USD wert.", "Richtig: Mengennotierung = Einheiten Auslandswährung je Euro.", "Klausur 2022, 1h"),
  rf("rf22i", K5, false, "Expansive Fiskalpolitik stimuliert in einer offenen Volkswirtschaft ceteris paribus die Nettoexporte.", "Falsch: Höheres Y erhöht die Importe, die Nettoexporte sinken.", "Klausur 2022, 1i"),
  rf("rf22j", K5, true, "Bei festen Wechselkursen muss die Zentralbank den inländischen Zinssatz an den ausländischen Zinssatz anpassen.", "Richtig: Aus der Zinsparität mit W = Wᵉ folgt i = iᵃ.", "Klausur 2022, 1j"),
  // ───── Klausur 2023 ─────
  rf("rf23a", K1, true, "Das BIP Deutschlands im Jahr 2021 betrug 3,57 Billionen Euro.", "Richtig.", "Klausur 2023, 5a"),
  rf("rf23b", K1, false, "Eine hohe Arbeitslosenquote korreliert mit hoher Wahrscheinlichkeit mit einer hohen Erwerbsquote.", "Falsch: Hohe Arbeitslosigkeit entmutigt eher und geht mit niedrigerer Erwerbsbeteiligung einher.", "Klausur 2023, 5b"),
  rf("rf23c", K2, false, "Die Gleichgewichtsbedingung auf dem Gütermarkt lautet: Der Konsum muss gleich der Nachfrage sein.", "Falsch: Die **Produktion** muss gleich der Nachfrage sein (Y = Z).", "Klausur 2023, 5c"),
  rf("rf23d", K1, false, "Die Arbeitslosenquote wird in der Konjunkturdiagnose als Frühindikator genutzt.", "Falsch: Sie ist ein **Spätindikator**, weil Unternehmen erst verzögert einstellen oder entlassen.", "Klausur 2023, 5d"),
  rf("rf23e", K2, true, "Wertpapierkurse und Zinssätze bewegen sich in entgegengesetzter Richtung.", "Richtig: P_B = NW/(1 + i).", "Klausur 2023, 5e"),
  rf("rf23f", K3, true, "Bei der ursprünglichen Phillipskurve handelt es sich um die negative Beziehung zwischen Arbeitslosigkeit und Inflation.", "Richtig: Bei verankerten Erwartungen Niveau von π gegen u.", "Klausur 2023, 5f"),
  rf("rf23g", K3, true, "Bei einer positiven Outputlücke übersteigt die tatsächliche Inflationsrate die erwartete Inflationsrate.", "Richtig: π − πᵉ = (α/L)(Y − Y_n) > 0.", "Klausur 2023, 5g"),
  rf("rf23h", K5, false, "Wenn der Wechselkurs in Mengennotierung 0,6 USD/EUR beträgt, dann ist der Wechselkurs in Preisnotierung 2,4 EUR/USD.", "Falsch: Preisnotierung = 1/0,6 = 1,6667 EUR/USD.", "Klausur 2023, 5h"),
  rf("rf23i", K5, false, "Mit der Öffnung der Wirtschaft für internationalen Handel wird der Staatsausgabenmultiplikator größer.", "Falsch: Er wird kleiner, weil ein Teil der Nachfrage auf Importe entfällt (im₁ im Nenner).", "Klausur 2023, 5i"),
  rf("rf23j", K5, true, "Eine reale Aufwertung bedeutet, dass inländische Güter relativ zu ausländischen Gütern teurer werden.", "Richtig: W_r = W·P/Pᵃ steigt.", "Klausur 2023, 5j"),
  // ───── Klausur 2024 ─────
  rf("rf24a", K1, false, "Das Bruttoinlandsprodukt ist immer größer als das Bruttonationaleinkommen.", "Falsch: Das hängt vom Saldo der Primäreinkommen ab; in Deutschland ist das BNE meist größer.", "Klausur 2024, 5a"),
  rf("rf24b", K1, true, "Die Konsumausgaben der privaten Haushalte machen rund die Hälfte des Bruttoinlandsprodukts aus.", "Richtig: ca. 50 % in Deutschland.", "Klausur 2024, 5b"),
  rf("rf24c", K1, false, "Inflation nützt Gläubigern und schadet Schuldnern.", "Falsch: Unerwartete Inflation entwertet Forderungen – sie nützt Schuldnern.", "Klausur 2024, 5c"),
  rf("rf24d", K1, true, "Stromgrößen (z. B. Entlassungen) werden über einen Zeitraum hinweg, Bestandsgrößen (z. B. Arbeitslosenzahl) zu einem bestimmten Zeitpunkt gemessen.", "Richtig.", "Klausur 2024, 5d"),
  rf("rf24e", K2, false, "Ein Anstieg der Investitionen um eine Einheit erhöht im Gleichgewicht die Produktion um eine Einheit.", "Falsch: Multiplikatoreffekt – Y steigt um mehr als eine Einheit.", "Klausur 2024, 5e"),
  rf("rf24f", K2, false, "Die Zentralbank kann das Geldangebot ausweiten, indem sie Wertpapiere verkauft.", "Falsch: Sie muss Wertpapiere **kaufen**.", "Klausur 2024, 5f"),
  rf("rf24g", K2, true, "Als alternativer Ansatz für das Gleichgewicht am Gütermarkt gilt Investitionen = Sparen.", "Richtig: I = S + (T − G).", "Klausur 2024, 5g"),
  rf("rf24h", K4, false, "Wirtschaftswachstum gab es in der Menschheitsgeschichte immer.", "Falsch: Bis ca. 1500 stagnierte das Pro-Kopf-Einkommen (Malthus); dauerhaftes Wachstum erst seit der Industrialisierung.", "Klausur 2024, 5h"),
  rf("rf24i", K5, true, "Eine reale Aufwertung bedeutet, dass inländische Güter relativ zu ausländischen Gütern teurer werden.", "Richtig.", "Klausur 2024, 5i"),
  rf("rf24j", K5, true, "Mit der Öffnung der Wirtschaft für internationalen Handel wird der Staatsausgabenmultiplikator kleiner.", "Richtig: Importleck.", "Klausur 2024, 5j"),
  // ───── Klausur 2025 ─────
  rf("rf25a", K1, false, "Das Bruttoinlandsprodukt (BIP) ist immer größer als das Bruttonationaleinkommen (BNE).", "Falsch: abhängig vom Saldo der Primäreinkommen.", "Klausur 2025, 5a"),
  rf("rf25b", K1, true, "Inflation nützt Schuldnern und schadet Gläubigern.", "Richtig (bei unerwarteter Inflation): Der reale Wert der Schulden sinkt.", "Klausur 2025, 5b"),
  rf("rf25c", K1, true, "Die Erwerbsquote misst den Anteil der Erwerbspersonen am Arbeitskräftepotenzial.", "Richtig: Erwerbsquote = L/AKP.", "Klausur 2025, 5c"),
  rf("rf25d", K2, false, "Ein Anstieg der marginalen Konsumquote führt zu einem Rückgang der Produktion.", "Falsch: c₁ ↑ erhöht den Multiplikator und damit die Produktion.", "Klausur 2025, 5d"),
  rf("rf25e", K2, true, "Die Zentralbank kann das Geldangebot ausweiten, indem sie Wertpapiere ankauft.", "Richtig.", "Klausur 2025, 5e"),
  rf("rf25f", K2, false, "Das reale Geldangebot ist entlang der LM-Kurve konstant.", "Falsch: Bei Zinssteuerung (horizontale LM) passt die Zentralbank die Geldmenge an; mit steigendem Y steigt die reale Geldmenge.", "Klausur 2025, 5f"),
  rf("rf25g", K2, true, "Als alternativer Ansatz für das Gleichgewicht am Gütermarkt gilt Investitionen = Sparen.", "Richtig.", "Klausur 2025, 5g"),
  rf("rf25h", K3, false, "Die natürliche Arbeitslosenquote lässt sich durch strukturelle Reformen nicht beeinflussen.", "Falsch: Reformen senken z oder μ und damit u_n.", "Klausur 2025, 5h"),
  rf("rf25i", K3, false, "Sind die Inflationserwartungen adaptiv, fällt es der Zentralbank leichter, die Produktion beim Produktionspotenzial zu stabilisieren.", "Falsch: Bei adaptiven Erwartungen ist eine Rezession nötig, um die Inflation zu senken – verankerte Erwartungen erleichtern die Stabilisierung.", "Klausur 2025, 5i"),
  rf("rf25j", K4, true, "Dauerhaftes Wirtschaftswachstum basiert letztlich auf technischem Fortschritt.", "Richtig: Kapitalakkumulation allein führt wegen abnehmender Grenzerträge nicht zu dauerhaftem Wachstum.", "Klausur 2025, 5j"),
  // ───── Ergänzungen ─────
  rf("rfx01", K1, false, "Der Kauf einer Aktie zählt in der VGR zu den Investitionen.", "Falsch: Investitionen sind Käufe neuer Kapitalgüter; Aktienkäufe sind Finanztransaktionen."),
  rf("rfx02", K1, true, "Im Basisjahr stimmen nominales und reales BIP überein.", "Richtig: Mengen werden mit denselben Preisen bewertet; der Deflator ist 100."),
  rf("rfx03", K1, false, "Der BIP-Deflator enthält die Preise importierter Konsumgüter.", "Falsch: Er misst nur Preise inländisch produzierter Güter; Importe sind im VPI enthalten."),
  rf("rfx04", K1, true, "Der Laspeyres-Index neigt dazu, die Inflation zu überschätzen.", "Richtig: Substitutionsverzerrung durch festen Warenkorb."),
  rf("rfx05", K1, false, "Nach dem ILO-Konzept gilt als arbeitslos, wer weniger als 15 Stunden pro Woche arbeitet.", "Falsch: Das ist das BA-Konzept; nach ILO ist man ab einer Wochenstunde erwerbstätig."),
  rf("rfx06", K1, true, "Transferzahlungen wie das Kindergeld zählen nicht zum Staatskonsum G.", "Richtig: Ihnen steht keine Leistung gegenüber."),
  rf("rfx07", K1, false, "Für die durchschnittliche jährliche Wachstumsrate verwendet man das arithmetische Mittel der Einzelraten.", "Falsch: Das geometrische Mittel ist korrekt."),
  rf("rfx08", K2, true, "Der Steuermultiplikator ist betragsmäßig kleiner als der Staatsausgabenmultiplikator.", "Richtig: c₁/(1 − c₁) < 1/(1 − c₁)."),
  rf("rfx09", K2, true, "Werden Staatsausgaben und Steuern um denselben Betrag erhöht, steigt die Produktion genau um diesen Betrag.", "Richtig: Haavelmo-Theorem."),
  rf("rfx10", K2, false, "Ein höherer Mindestreservesatz vergrößert den Geldschöpfungsmultiplikator.", "Falsch: θ ↑ verkleinert ihn."),
  rf("rfx11", K2, false, "Bei Zinssteuerung verschiebt expansive Fiskalpolitik die LM-Kurve nach oben.", "Falsch: Sie verschiebt die IS nach rechts; die LM bleibt beim Zinsziel."),
  rf("rfx12", K2, true, "Das Sparparadoxon besagt, dass höhere Sparabsichten aller Haushalte kurzfristig die Produktion senken, ohne die gesamtwirtschaftliche Ersparnis zu erhöhen.", "Richtig."),
  rf("rfx13", K3, true, "Eine Erhöhung des Arbeitslosengeldes erhöht ceteris paribus die natürliche Arbeitslosenquote.", "Richtig: z ↑ → WS nach oben → u_n ↑."),
  rf("rfx14", K3, false, "Ein höherer Gewinnaufschlag μ erhöht den Reallohn.", "Falsch: W/P = 1/(1 + μ) sinkt."),
  rf("rfx15", K3, true, "Bei adaptiven Erwartungen steigt die Inflation von Jahr zu Jahr, solange die Arbeitslosigkeit unter der natürlichen Quote liegt.", "Richtig: akzelerierende Phillipskurve."),
  rf("rfx16", K3, false, "Expansive Fiskalpolitik erhöht mittelfristig die Produktion über das Produktionspotenzial.", "Falsch: Mittelfristig Y = Y_n; es kommt zu Crowding-out."),
  rf("rfx17", K3, true, "Ein Ölpreisschock kann zu Stagflation führen.", "Richtig: Y_n sinkt, Inflation steigt."),
  rf("rfx18", K3, true, "Nach dem Taylor-Prinzip sollte die Zentralbank den Nominalzins stärker erhöhen, als die Inflation steigt.", "Richtig: Nur so steigt auch der Realzins."),
  rf("rfx19", K3, false, "Der Realzins entspricht dem Nominalzins plus der erwarteten Inflation.", "Falsch: r = i − πᵉ."),
  rf("rfx20", K4, false, "Eine höhere Sparquote erhöht dauerhaft die Wachstumsrate des BIP pro Kopf.", "Falsch: Sie erhöht das Niveau, nicht die dauerhafte Rate."),
  rf("rfx21", K4, true, "Für internationale Wohlstandsvergleiche sind Kaufkraftparitäten besser geeignet als Marktwechselkurse.", "Richtig."),
  rf("rfx22", K4, true, "Die Cobb-Douglas-Funktion Y = A·K^α·N^(1−α) weist konstante Skalenerträge auf.", "Richtig: α + (1 − α) = 1."),
  rf("rfx23", K4, false, "Bei einer Wachstumsrate von 2 % verdoppelt sich das BIP nach etwa 50 Jahren.", "Falsch: 70/2 = 35 Jahre."),
  rf("rfx24", K5, true, "Ein Leistungsbilanzüberschuss entspricht einem Nettokapitalexport.", "Richtig."),
  rf("rfx25", K5, true, "Eine Zinserhöhung im Inland führt bei flexiblen Wechselkursen zu einer Aufwertung der Inlandswährung.", "Richtig: Zinsparität."),
  rf("rfx26", K5, false, "Bei festen Wechselkursen ist Geldpolitik besonders wirksam.", "Falsch: Sie ist wirkungslos (i = iᵃ)."),
  rf("rfx27", K5, true, "Steigt die Auslandsnachfrage, verbessert sich die Handelsbilanz des Inlands.", "Richtig: ΔX > im₁ΔY."),
];
