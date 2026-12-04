# Wissenslandkarte Makroökonomie (Prof. Dr. Erhardt, FH Südwestfalen, WiSe 26/27)

> Grundlage der Lernplattform. Erstellt aus **allen 22 Dateien** im Kursordner (416 Seiten; `Combined.pdf` ist die Zusammenfassung aller Einzeldateien und enthält keine zusätzlichen Inhalte).
> Lehrbuch: Blanchard/Illing (2025), *Makroökonomie*, 9. Aufl., Pearson.

---

## 0. Quellenverzeichnis

| Nr. | Datei | Inhalt | Seiten |
|---|---|---|---|
| Q1 | `Vorlesung 01.pdf` | Syllabus: Mikro vs. Makro, Wirtschaftskreislauf, Zeithorizonte, Lernziele, Termine, Prüfung, Bonuspunkte | 17 |
| Q2 | `03.pdf` | Kapitel 1 – Makroökonomische Indikatoren (BIP, Inflation, Arbeitslosigkeit) | 67 |
| Q3 | `02.pdf` | Kapitel 2 – Kurze Frist (Gütermarkt, Geldmarkt, IS-LM) | 68 |
| Q4 | `3 Mittlere Frist_…pdf` | Kapitel 3 – Mittlere Frist (Arbeitsmarkt, Phillipskurve, IS-LM-PC) | 61 |
| Q5 | `4 Lange Frist_…pdf` | Kapitel 4 – Lange Frist (Wachstum, Solow, KKP) | 25 |
| Q6 | `5 Offene Volkswirtschaft_…pdf` | Kapitel 5 – Offene Volkswirtschaft (Zahlungsbilanz, Wechselkurse, Mundell-Fleming) | 42 |
| Q7 | `Formelsammlung.pdf` | Offizielle Formelsammlung (Stand 05.10.2026) – **in der Klausur erlaubt** | 7 |
| Q8 | `Übung 01.pdf` | Übungsblatt 1 (Ü1.1–Ü1.12) | 8 |
| Q9 | `Übung 02.pdf` | Übungsblatt 2 (Ü2.1–Ü2.10) | 8 |
| Q10 | `2 Uebungsblatt …_mit Loesung.pdf` | Übungsblatt 2 **mit Lösungsskizzen** (SoSe 2025) | 19 |
| Q11 | `3_Uebungsblatt_…Kompakt.pdf` | Übungsblatt 3 (Ü3.1–Ü3.10) | 12 |
| Q12 | `4_Uebungsblatt_…Kompakt.pdf` | Übungsblatt 4 (Ü4.1–Ü4.4) | 3 |
| Q13 | `5_Uebungsblatt_…Kompakt.pdf` | Übungsblatt 5 (Ü5.1–Ü5.6) | 5 |
| Q14 | `Prüfung 01.pdf` | Altklausur SoSe 2022 (23.09.2022) | 15 |
| Q15 | `Prüfung 02.pdf` | Altklausur SoSe 2023 (22.09.2023) | 13 |
| Q16 | `Prüfung 03.pdf` | Altklausur SoSe 2024 (20.09.2024) | 19 |
| Q17 | `Prüfung 04.pdf` | Altklausur SoSe 2025 (19.09.2025) | 17 |
| Q18 | FAZ 21.02.2023 „Angepasste Inflationsraten von Destatis“ | VPI-Rebasierung 2015→2020, Wägungsschema, Kerninflation | 3 |
| Q19 | FAZ 04.05.2022 „EZB-Direktorin Schnabel hält Zinserhöhung im Juli für möglich“ | Inflationserwartungen, Lohn-Preis-Spirale, vorausschauende Geldpolitik | 2 |
| Q20 | FAZ 02.03.2022 „Die EZB muss die Inflation konsequent bekämpfen“ | Stagflation, Ölschock 1973, Lehren für die EZB | 2 |
| Q21 | FAZ 02.04.2017 „Exportiert Deutschland zu viel?“ (Scan, per Bild gelesen) | Leistungsbilanzüberschuss = Kapitalexport, Binnennachfrage | 3 |
| Q22 | `Combined.pdf` | Zusammenfassung Q1–Q21 | 416 |

**Klausur-Rahmen (Q1, Q14–Q17):** 90 Minuten, 90 Punkte (1 Punkt ≈ 1 Minute), Hilfsmittel: nicht-programmierbarer Taschenrechner + Formelsammlung. Rundung: 2 Nachkommastellen, Anteilswerte 4 Nachkommastellen als Dezimalzahl. Rechenweg muss nachvollziehbar sein, Zeichnungen beschriften.
**Termin WiSe 26/27:** Klausur **01.02.2027, 08:00–09:30, Audimax**; Anmeldefrist 03.01.2027. Bonuspunkte (max. 9) zählen **nicht** zum Bestehen.

**Notenschlüssel (identisch in allen 4 Altklausuren):**
Originalformulierung: „bis 86 = 1,0; bis 82 = 1,3; … bis 45 = 4,0; weniger als 45 = 5,0“. Die Plattform liest das als Untergrenzen:
| Punkte | 86–90 | 82–85,5 | 77–81,5 | 73–76,5 | 68–72,5 | 64–67,5 | 59–63,5 | 55–58,5 | 50–54,5 | 45–49,5 | < 45 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Note | 1,0 | 1,3 | 1,7 | 2,0 | 2,3 | 2,7 | 3,0 | 3,3 | 3,7 | 4,0 | 5,0 |

---

## 1. Gesamtstruktur und Zusammenhänge

```mermaid
graph TD
  S[Syllabus: Mikro vs. Makro, Wirtschaftskreislauf, Zeithorizonte] --> K1
  K1[K1 Indikatoren: BIP, Inflation, Arbeitslosigkeit] --> K2
  K2[K2 Kurze Frist: Gütermarkt → IS, Geldmarkt → LM] --> K3
  K3[K3 Mittlere Frist: WS-PS → u_n, Phillipskurve → PC, IS-LM-PC] --> K4
  K4[K4 Lange Frist: Solow, Cobb-Douglas, TFP, KKP]
  K2 --> K5[K5 Offene VW: Zahlungsbilanz, Wechselkurs, offene IS-LM, Zinsparität]
  K1 -- "Okun: g_Y ↔ Δu" --> K2
  K1 -- "Phillipskurve: u ↔ π" --> K3
  K1 -- "Verwendungsseite C+I+G+NX" --> K2
  K1 -- "BIP vs. BNE / Saldo Primäreinkommen" --> K5
  K2 -- "Multiplikator 1/(1-c1)" --> K5
  K3 -- "Y_n = L(1-u_n)" --> K4
  K4 -- "KKP-Wechselkurs" --> K5
  K3 -- "Fisher r = i - πᵉ" --> K5
```

**Zeithorizonte (roter Faden, Q1 Folie 6–7):**
| Frist | Zeitraum | Bestimmt durch | Modell |
|---|---|---|---|
| Kurz | < 1 Jahr | gesamtwirtschaftliche Güternachfrage | Gütermarkt, IS-LM (Preise fix) |
| Mittel | 1–10 Jahre | Angebot: Produktionspotenzial, Arbeitsmarkt, Strukturen | WS-PS, Phillipskurve, IS-LM-PC |
| Lang | 10–50 Jahre | Sparquote, technisches Wissen, Bildung, Institutionen | Solow / neue Wachstumstheorie |
| Offen | — | Handel, Kapitalverkehr, Wechselkurs | Mundell-Fleming (IS-LM offen) |

**Konjunkturzyklus:** Aufschwung → Boom → Abschwung → Rezession (Rezession i.d.R.: reales BIP-Wachstum < 0 in zwei aufeinanderfolgenden Quartalen). Depression nach 10%/3-Jahres-Kriterium.

---

## 2. Kapitel-Landkarte (Inhalte, Definitionen, Formeln, Beispiele)

### Syllabus (Q1)
- **Mikroökonomie** („Froschperspektive“): Verhalten einzelner Haushalte/Unternehmen. **Makroökonomie** („Vogelperspektive“): gesamtwirtschaftliche Aggregate (Wachstum, Inflation, Arbeitslosigkeit).
- **Trugschluss der Verallgemeinerung:** Einzelwirtschaftlich rationale Entscheidungen führen aggregiert zu unbeabsichtigten Ergebnissen. Quiz: (1a) eine Tankstelle öffnet 2 h länger → Umsatz ↑; (1b) alle → kaum Umsatzplus (Umverteilung). (2a) Sie heben Ihr Geld ab → Bank nicht pleite; (2b) alle heben ab → Bank Run → Pleite.
- **Einfacher Wirtschaftskreislauf:** Haushalte ↔ Unternehmen über Gütermärkte (Ausgaben/Einnahmen) und Faktormärkte (Arbeit, Boden, Kapital ↔ Löhne, Gewinne, Zinsen, Mieten). Güterströme und Geldströme gegenläufig, wertgleich.
- Lernziele (5): Fachbegriffe erläutern; Möglichkeiten/Grenzen wirtschaftspolitischer Maßnahmen; kontroverse Lehrmeinungen; öffentlichen Diskurs einordnen; Gesamtumfeld eines Unternehmens einschätzen.

### Kapitel 1 – Makroökonomische Indikatoren (Q2, Q7 §1, Q8)
**Leitfragen:** Was ist das BIP, wie berechnet? Nominal vs. real? Ist BIP ein guter Wohlstandsmaßstab? VPI vs. BIP-Deflator? Warum Inflation wichtig? Wie Arbeitslosigkeit messen? Aussagekraft der Quote?

**1.1 BIP**
- **VGR** = Buchführungssystem des Staates. Maß der Produktion: **BIP**.
- **Drei Berechnungsmethoden:** Entstehungsseite (Einnahmen/Angebot), Verteilungsseite (Einkommen), Verwendungsseite (Ausgaben/Nachfrage).
- **Vollständiger Wirtschaftskreislauf** (Staat, Haushalte, Unternehmen, Ausland, Faktor-, Güter-, Finanzmärkte): Konsum, Steuern, Transfers, Staatsausgaben, Neuverschuldung, private Ersparnis, Kredite der Unternehmen, Investitionen, Exporte, Importe, Kapitalexporte/-importe. VGR erfasst nur Geldströme (kein Informationsverlust).
- **Entstehungsseite:** (i) Wert aller Endprodukte im Inland in einem Zeitraum (keine Vorleistungen → keine Doppelzählung); (ii) Summe aller Mehrwerte. **Mehrwert = Produktionswert − Vorleistungen.**
  - Beispiel Erzbergwerk/Stahlhütte/VW: Produktionswerte 6.700/15.500/27.400; Mehrwerte 6.700/8.800/11.900 = 27.400; Faktoreinkommen 27.400 (Löhne 13.700, Zinsen 4.400, Mieten 2.000, Gewinne 7.300).
  - VGR DE 2025: Bruttowertschöpfung 4.104,4 Mrd. € (90,6 %) + Gütersteuern − Gütersubventionen 425,4 → **BIP 4.529,7 Mrd. €**.
- **Verteilungsseite:** BIP = Arbeitnehmerentgelt + Unternehmens-/Vermögenseinkommen + Saldo Primäreinkommen(−) … bzw. Überleitung:
  - BIP 4.529,7 + Saldo Primäreinkommen 161,2 = **BNE 4.690,9** − Abschreibungen 918,3 = **NNE 3.772,6** − (Produktions-/Importabgaben − Subventionen) 404,2 = **Volkseinkommen 3.368,4** = Arbeitnehmerentgelt 2.472,1 + Unternehmens-/Vermögenseinkommen 896,3.
- **BIP vs. BNE:** BIP = Inlandskonzept (Produktion im Inland, GDP); BNE = Inländerkonzept (Einkommen der Inländer, GNP; früher Bruttosozialprodukt). **BNE = BIP + Saldo der Primäreinkommen** (= Primäreinkommen der Inländer aus dem Ausland − Primäreinkommen der Ausländer aus dem Inland). Beispiele: tschechischer Pendler bei BMW München → BIP DE ↑, BNE CZ ↑; Münchner mit US-Dividende → BIP USA ↑, BNE DE ↑. Empirie 2015: DE BIP 3.332 / BNE 3.427 (+2,9 %); Irland 246 / 206 (−16,3 %).
- **NNE = BNE − Abschreibungen** (besserer Indikator Lebensstandard). **Volkseinkommen = NNE − (indirekte Steuern − Subventionen)**.
- **Verwendungsseite:** **BIP = C + I + G + X − IM**; DE 2025: C 2.449,1 (54,0 %), G 1.012,8 (22,4 %), I 967,5 (21,4 %; Bau 466,0, Ausrüstung 270,7, sonstige 178,4, Vorratsveränderungen 52,4), inländische Verwendung 4.429,4, Außenbeitrag NX 100,3 (2,2 %; X 1.816,0, IM 1.715,7).
  - C inkl. Organisationen ohne Erwerbszweck; G ohne Transfers; I = Anlage- + Lagerinvestitionen (inkl. privater Wohnungsbau); NX = X − IM (X > IM Handelsbilanzüberschuss).
- **Nominales BIP:** BIP_t = Σ p_tⁱ q_tⁱ (laufende Preise). 1991: 1.579,8; 2021: 3.570,6 Mrd. € (+126 % – aber Preiseffekte!).
- **Reales BIP (Festpreismethode):** Y_t = Σ p_0ⁱ q_tⁱ. Ein-Gut-Beispiel: Mengen 10/12/13, Preise 20.000/24.000/26.400 € → nominal 200.000/288.000/343.200; real 200.000/240.000/260.000; Deflator 1,00/1,20/1,32.
- **Vorjahrespreismethode (Kettenindex, seit 2005):** Y_t = Y_{t−1} · Σp_{t−1}q_t / Σp_{t−1}q_{t−1}. Vorteil: Preisstruktur aktuell, Wachstumsraten unabhängig vom Basisjahr (Beispiel Konsum-/Investitionsgüter 2000–2003: Festpreis-Wachstum 4,5/5,3/6,0 % [Basis 2000] vs. −1,1/−0,8/−0,1 % [Basis 2003]; Kettenindex 4,5/2,6/1,3 %).
- Wachstumsraten (Q7): Δx = x_t − x_{t−1}; g_t = (x_t/x_{t−1} − 1)·100; g_{0,n} = (x_n/x_0 − 1)·100; **geometrisches Mittel** ḡ = [(Π(1+g_i))^{1/(n−1)} − 1]·100 = [(x_n/x_0)^{1/(n−1)} − 1]·100 (n = Anzahl Jahre, n−1 Perioden).
- **Grenzen des BIP:** keine Marktpreise (Hausarbeit, Ehrenamt); Staat nur zu Kosten bewertet; Katastrophen/Kriege können BIP erhöhen (Hochwasser 2021 NRW); verteilungsblind; Umwelt/Nachhaltigkeit („Wohlstand auf Pump“); Schattenwirtschaft. **Alternative:** Nationaler Wohlfahrtsindex (NWI), Human Development Index (HDI) – stark positiv mit BIP pro Kopf korreliert. **Vorteile BIP:** transparent/manipulationssicher, international vergleichbar, lange Zeitreihen.

**1.2 Inflationsrate**
- **Inflation** = Anstieg des allgemeinen Preisniveaus; **Deflation** = Sinken. Inflation führt zum Auseinanderfallen nominal/real → Umverteilung (Schuldner gewinnen, Gläubiger verlieren bei unerwarteter Inflation); **Geldillusion**; **kalte Progression**. Deflation nicht erstrebenswert (ähnliche oder größere Probleme: Geldpolitik, Nominallohnsenkungen). „Optimale“ Inflation ≈ **2 %**. Indexierung als Diskussionspunkt.
- **Hyperinflation** (> 50 % pro Monat): Deutschland 1922/23 ≈ 322 % pro Monat. Ursache: Staatsverschuldung → Notenbank kauft Staatsanleihen → Druckerpresse. Reform 1923: Rentenmark, Gelddruckverbot, Entlassung 1/3 Staatsbedienstete, Aussetzung/Reduktion Reparationen.
- **Inflationsrate:** π_t = (P_t − P_{t−1})/P_{t−1} · 100. Ein-Gut-Beispiel 10 € → 11 € → 12 €: 10 % bzw. 9 %.
- Vier-Güter-Beispiel (Brot, Eier, Kartoffeln, Milch): arithmetisches Mittel der Preismesszahlen 21 % (falsch, ungewichtet). **Laspeyres** P^L = Σp_t q_0 / Σp_0 q_0 = 224,70/207,60 = 1,0824 → 8,24 % („Lass‘ sein!“ – konstanter Warenkorb). **Paasche** P^P = Σp_t q_t / Σp_0 q_t = 238,30/228,70 = 1,0420 → 4,20 % („Pass‘ an!“ – aktuelle Mengen). Laspeyres > Paasche (Substitutionsverzerrung).
- **VPI** = Laspeyres-Index (Warenkorb, Wägungsschema Basisjahr 2020); **HVPI** = harmonisiert für Euroraum. August 2026: 2,9 %. Probleme: neue Güter (Warenkorbanpassung), Qualitätsverbesserungen (hedonischer Preisindex; Beispiel CPU 3,0→3,3 GHz = +10 % Qualität, Preise +15 % → korrigiert +5 %; Gefahr Manipulation), Substitutionsverzerrung (Überschätzung 1–2 Prozentpunkte). Warenkorb-Beispiele 1980 (Heimcomputer) … 2000 (Digitalkamera, DSL).
- **BIP-Deflator** De_t = BIP_t / Y_t · 100 = Paasche-Index aller im Inland produzierten Güter (inkl. Staat, ohne Importe). Beispiel 2021/2020: 3.571/3.186 = 1,121; 3.332/3.097 = 1,076 → π = 4,18 %. Verlauf VPI ≈ Deflator.
- Q18 (FAZ 2023): Rebasierung VPI 2015→2020 änderte Wägungsschema → Inflation 2022 korrigiert von 7,9 % auf 6,9 %, Höchstwert Okt. 2022 von 10,4 % auf 8,8 %; Kerninflation (ohne Energie/Lebensmittel) 5,2 → 5,6 %; EZB erhöhte um 0,5 Pp.

**1.3 Arbeitslosenquote**
- **L = N + U** (Erwerbspersonen = Erwerbstätige + Erwerbslose); **u = U/L**; **Erwerbsquote = L / AKP** (Bevölkerung 15–65 = Arbeitskräftepotenzial).
- **ILO** (international, Stichprobe/Befragung): 15–74 Jahre, in Berichtswoche nicht erwerbstätig (< 1 h), in letzten 4 Wochen aktiv gesucht, innerhalb 2 Wochen verfügbar, unabhängig von Meldung. **BA** (§ 16 SGB III, Totalerhebung, Stichtag): < 15 h/Woche beschäftigt, 15 bis Renteneintritt, verfügbar für ≥ 15 h, **persönlich arbeitslos gemeldet**. ILO-Quote meist < BA-Quote.
- Bestandsgröße (Zeitpunkt, z.B. Arbeitslosenquote) vs. Stromgröße (pro Zeiteinheit, z.B. Entlassungen/Einstellungen). Gleiche Quote kann aktiven oder „sklerotischen“ Arbeitsmarkt bedeuten; Langzeitarbeitslosenanteil: DK 21 %, GR 70 %, USA 14 %. Erwerbsquote prozyklisch (Discouraged Worker).
- **Okun’sches Gesetz** (Zielharmonie): Euroraum 1999–2023 Δu = 0,12 − 0,21·g_Y (R² = 0,46).
- **Phillipskurve** (Zielkonflikt): u ↓ → π ↑ (Ausblick K3).
- Arbeitslosenquote ist **Spätindikator** (nicht Frühindikator; Klausur 2023 R/F d).

### Kapitel 2 – Kurze Frist (Q3, Q7 §2, Q9, Q10)
**Leitfragen:** Gleichgewicht Gütermarkt? Wirkung Fiskalpolitik? Gleichgewicht Geldmarkt? Wie steuert die Zentralbank Zinsen? Rolle der Geschäftsbanken? IS-LM: Produktion & Zinsen? Wirkungen Fiskal-/Geldpolitik?

**2.1 Gütermarkt** (Keynes: Schwankungen der Güternachfrage verursachen Konjunktur; Weltwirtschaftskrise als Ausgangspunkt)
- Z ≡ C + I + G + X − IM (Identität); geschlossen: Z ≡ C + I + G.
- **Konsumfunktion** C = c₀ + c₁(Y − T), c₀ > 0 (autonomer Konsum, „Entsparen“), 0 < c₁ < 1 (marginale Konsumquote; marginale Sparquote 1 − c₁). Verfügbares Einkommen Y_D = Y − T (T = Nettosteuern = Steuern − Transfers). Schätzung DE: c₁ ≈ 0,68.
- Gleichgewicht Y = Z: **Y = 1/(1−c₁) · [c₀ + Ī + G − c₁T]** (Multiplikator × autonome Ausgaben). Grafik: 45°-Linie, ZZ-Steigung c₁. Nachfragelücke (deflatorisch, Lageraufbau) vs. Angebotslücke (inflatorisch, Lagerabbau).
- **Multiplikator** 1/(1−c₁) als geometrische Reihe 1 + c₁ + c₁² + … (c₁ = 0,6 → 2,5). Wirkt auch nach unten. Finanzkrise USA: Konsumeinbruch trotz steigendem Einkommen (c₀ ↓, Erwartungen!).
- **Sparparadoxon** (Q10 Ü2.2c): c₁ ↓ → Y ↓ trotz Sparabsicht.
- **Fiskalpolitik:** ΔY = ΔG · 1/(1−c₁); ΔY = ΔT · (−c₁)/(1−c₁); **Haavelmo-Theorem:** ΔG = ΔT → ΔY = ΔG (Multiplikator 1). Expansiv: G ↑ oder T ↓; kontraktiv: G ↓ oder T ↑; i.d.R. antizyklisch. Haushalt: G = T ausgeglichen, G > T Defizit, G < T Überschuss.
- **Grenzen aktiver Fiskalpolitik:** Time Lags (Risiko prozyklisch), Nebenwirkungen (Inflation), Asymmetrie (Ausgaben in Rezession leichter als Kürzung im Boom) → Defizite und Staatsverschuldung. Neuverschuldung vs. Gesamtverschuldung; Maastricht 60 % BIP; Schuldenbremse 0,35 % BIP; Zinsausgabenquote 2023 8,4 %.
- **Automatische Stabilisatoren:** einkommensabhängige Steuern T = t₁Y (Multiplikator 1/(1 − c₁(1−t₁)) kleiner), Transfers (Arbeitslosengeld) dämpfen Schwankungen.

**2.2 Geldmarkt**
- **Geld:** Warengeld vs. Rechengeld (Fiat); Funktionen: Zahlungsmittel, Recheneinheit, Wertaufbewahrung. Zigarettenwährung vor 1948. **M1** = Bargeld + Sichteinlagen (M2, M3 liquiditätsabnehmend).
- **Geldnachfrage** M^d = P·Y·L(i) (∂M^d/∂Y > 0, ∂M^d/∂i < 0); Opportunitätskosten = Zins; Kassenhaltungskoeffizient M^d/(PY) = L(i). Effektive Zinsuntergrenze (i = 0 → Liquiditätsfalle).
- **Geldmarktgleichgewicht** M = M^d. **Zinssteuerung** (heute üblich): Zentralbank setzt i₀ und stellt so viel Geld bereit wie nachgefragt → Geldangebot endogen.
- **Kurse und Zinsen:** i_eff = (NW − P_B)/P_B ⇔ P_B = NW/(1+i_eff); inverse Beziehung (96 € → 4 %, 98 € → 2 %, 100 € → 0 %). Arbitrage → einheitlicher Geldmarktzins (Leitzins).
- **Offenmarktgeschäfte:** expansiv = Zentralbank **kauft** Wertpapiere → Geldmenge ↑, Kurse ↑, Zins ↓; kontraktiv = verkauft.
- **EZB:** Eurosystem, Ziel Preisniveaustabilität (Art. 105 Maastricht), mittelfristig HVPI 2 %; EZB-Rat (Direktorium 6 + nationale Präsidenten); Unabhängigkeit, keine Defizitfinanzierung; Leitzins + Zinskorridor (Einlagefazilität, Hauptrefi, Spitzenrefi).
- **Zweistufiges Bankensystem:** Zentralbankgeld (Bargeld + Reserven = Geldbasis H) und Giralgeldschöpfung der Geschäftsbanken (T-Konten). Beispiel Überschussreserve 1.500, c = 1/3, θ = 1/4 → max. Kredit 3.000.
- **Geldschöpfungsmultiplikator** ΔM = ΔH · 1/(c + θ(1−c)); Eurozone c ≈ 0,14, θ ≥ 0,01 → 6,73. Ü2.8: c = θ = 0,02, ΔH = 49.000 → 25,25 → 1.237.373,74 €.
- **Transmission (Zinskanal/Kreditmarkt):** Zinssenkung/Liquidität → Refinanzierungskosten ↓ → Kreditzinsen ↓ → C, I ↑ → Produktion/Beschäftigung ↑ (reale Effekte) bzw. Preisniveau ↑ (monetäre Effekte).

**2.3 IS-LM-Modell**
- **Investitionsfunktion** I = I(Y, i), ∂I/∂Y > 0 (b₁ marginale Investitionsquote), ∂I/∂i < 0.
- **IS-Kurve** Y = C(Y − T) + I(Y, i) + G → fallend (i ↓ → I ↑ → Multiplikator → Y ↑). **I = S + (T − G)** (bzw. I = S falls G = T) – darum „IS“; S = Y − T − C.
- **LM-Kurve** bei Zinssteuerung: **i = i₀** (horizontal; auch „MP-Kurve“). M/P = Y·L(i).
- Multiplikatoren mit einkommensabhängigen Investitionen: ΔY = ΔG/(1 − c₁ − b₁); ΔY = ΔT·(−c₁)/(1 − c₁ − b₁).
- **Rechenbeispiel Folie 57–60:** C = 80 + 0,8(Y−T), I = 150 + 0,1Y − 1.000i, G = T = 100, i = 10 % → IS: Y = 2.500 − 10.000i → Y = 1.500; G = 250 → Y = 4.000 − 10.000i → Y = 3.000 (ΔY = 1.500 = 150·10).
- **Politik-Tabelle:** T ↑ → IS links, Y ↓; G ↑ → IS rechts, Y ↑; Zins ↑ → LM oben, Y ↓; Zins ↓ → LM unten, Y ↑. Liquiditätsfalle (i = 0): Geldpolitik wirkungslos → nur Fiskalpolitik.
- **Policy-Mix Rezession 2001:** USA aggressiv expansiv (Fiskal + Geld) → schnelle Erholung; Euroraum zögerlich → längerer Einbruch.
- **Konjunkturursachen:** endogen (Psychologie/Erwartungen, monetäre Größen, reale Größen) vs. exogen (Krisen, Rohstoffe, Naturkatastrophen, Pandemien, Innovationen, falsche Wirtschaftspolitik).

### Kapitel 3 – Mittlere Frist (Q4, Q7 §3, Q11)
**Leitfragen:** Arten von Arbeitslosigkeit? Lohn-/Preissetzung & natürliche Arbeitslosenquote? Phillipskurve? Nachfrage-/Angebotsschocks im IS-LM-PC? Reaktion Geldpolitik, Neutralität des Geldes?

**Produktionspotenzial & Produktionslücke:** Mittelfristig Y = Y_n (normale Auslastung). Positive Lücke Y > Y_n (Boom), negative Y < Y_n. SVR-Schätzungen DE 2013–2027.

**3.1 Arbeitsmarkt**
- **Arten:** natürliche (strukturelle) Arbeitslosigkeit u_n = Sockel (friktionell, saisonal) + institutionell (Lohnersatz, Mindestlohn, Kündigungsschutz) + Mismatch (Qualifikation, Sektor, Region) → Strukturreformen, Vermittlung, Weiterbildung, Mobilität; **konjunkturelle** u − u_n (zu geringe Nachfrage) → Fiskal-/Geldpolitik. **u = u_n + (u − u_n).**
- **Reservationslohn:** Lohn, bei dem Indifferenz zwischen Arbeit und Arbeitslosigkeit. **Effizienzlöhne** (Henry Ford): Zahlung über Reservationslohn für Motivation/Produktivität.
- **Lohnsetzung (WS):** W = P^e·F(u, z), ∂F/∂u < 0, ∂F/∂z > 0; z.B. **W = P^e(1 − αu + z)**.
- **Preissetzung (PS):** **P = (1 + μ)W** (Y = N, Lohnstückkosten W, Aufschlag μ = Marktmacht; Energie-/Rohstoffkosten wirken wie μ ↑).
- **Gleichgewicht (P^e = P):** F(u_n, z) = 1/(1+μ); z.B. **1 − αu_n + z = 1/(1+μ) ⇔ u_n = [1 + z − 1/(1+μ)]/α**. Reallohn W/P = 1/(1+μ).
  - Beispiel (Folie 16): α = 4, μ = 0,25, z = 0,2 → u_n = (1,2 − 0,8)/4 = 0,10; W/P = 0,8.
  - z ↑ → WS nach oben → u_n ↑; μ ↑ → PS nach unten → u_n ↑.
- **Produktionspotenzial:** u = U/L = 1 − N/L; **N_n = L(1 − u_n); Y_n = N_n = L(1 − u_n)** (L = 40 Mio., u_n = 5 % → 38 Mio.).

**3.2 Phillipskurve** (eigenes Lernmodul)
- Herleitung: WS in PS einsetzen → **π_t = π_tᵉ + (μ + z) − α·u_t**.
- **Ursprüngliche Phillipskurve** (fest verankerte Erwartungen θ = 0, πᵉ = π*): π_t = π* + (μ + z) − αu_t → negative Beziehung u ↔ π (DE 1959–1970; Helmut Schmidt 1972: „Lieber 5 % Inflation als 5 % Arbeitslosigkeit“).
- Zusammenbruch in den 1970ern: (1) Ölpreisschocks (μ ↑ → Stagflation), (2) Änderung der Erwartungsbildung: **π_tᵉ = (1 − θ)π* + θπ_{t−1}**; θ stieg von 0 auf 1.
- **Modifizierte (akzelerierende) Phillipskurve** (adaptiv θ = 1, πᵉ = π_{t−1}): π_t − π_{t−1} = (μ + z) − αu_t → Zweitrundeneffekte, Lohn-Preis-Spirale (DE/USA 1970–1995).
- Seit 1990er: Inflationsziel (2 %) → Erwartungen wieder verankert → Rückkehr der ursprünglichen Kurve (Euroraum/USA 1999–2019). Achtung 2021–2023: anhaltende Verfehlung kann Erwartungen entankern.
- **Natürliche Arbeitslosenquote:** π = πᵉ ⇒ **u_n = (μ + z)/α** ⇒ **π_t − π_tᵉ = −α(u_t − u_n)**. u > u_n → π < πᵉ; u < u_n → π > πᵉ. μ ↑ oder z ↑ → PC nach oben/u_n ↑.
- **NAIRU** (Non-Accelerating Inflation Rate of Unemployment): π_t − π_{t−1} = 0 → u_n. Regressionen 1970–1995: DE π − π_{−1} = 1,05 % − 0,24u → u_n ≈ 4,4 %; USA 5,5 % − 0,83u → 6,6 %. **NAWRU** (EU-Kommission) DE ≈ 3,4 % (2025 Arbeitslosigkeit überwiegend strukturell).
- **Beveridge-Kurve:** Arbeitslose vs. offene Stellen. Bewegung entlang = konjunkturell; Verschiebung nach außen = natürlich ↑ (Mismatch). DE Okt. 2026: 2,96 Mio. Arbeitslose, 654.000 offene Stellen.

**3.3 IS-LM-PC-Modell**
- **Outputlücke ↔ Arbeitslosigkeit:** −(Y − Y_n)/L = u − u_n.
- **PC-Kurve:** **π_t − π_tᵉ = (α/L)(Y − Y_n)** (steigend; Y > Y_n → u < u_n → höhere Löhne → Inflation).
- **Fisher-Gleichung:** **r = i − πᵉ** (Investitionen hängen vom Realzins ab; Zentralbank steuert i).
- **IS:** Y = C(Y − T) + I(Y, r) + G; **LM:** r = ī − πᵉ (bzw. i = i₀); **natürlicher (neutraler) Zins r_n**: Realzins mit Y = Y_n.
- **Lösungsschema in 4 Schritten:** ① Schock (welche Kurve? Nachfrage G/T → IS; Leitzins → LM; Ölpreis → Y_n & PC) ② Kurze Frist (neues Y, Produktionslücke → π − πᵉ?) ③ Erwartungen (verankert: πᵉ bleibt, r konstant; adaptiv: πᵉ ↑ → r = i − πᵉ ↓ → Y ↑ weiter) ④ Mittlere Frist (Zentralbank setzt r = r_n → Y = Y_n). Ergebnis als **Pfeiltabelle** (Y, u, π, r, i).
- **Expansive Fiskalpolitik (G ↑):** kurz Y ↑, u ↓, π ↑, r –, i –; mittel verankert Y –, u –, π –, r ↑, i ↑; mittel adaptiv Y –, u –, π ↑, r ↑, i ↑ → **Crowding-out** privater Investitionen.
- **Expansive Geldpolitik (r ↓):** kurz Y ↑, u ↓, π ↑, r ↓, i ↓; mittel verankert alles –; adaptiv π ↑, i ↑ → **Neutralität des Geldes** (mittelfristig nur nominale Größen π, i).
- **Ölpreisschock (μ ↑):** Y_n ↓, PC nach links; kurz Y –, u –, π ↑; mittel verankert Y ↓, u ↑, π –, r ↑, i ↑; adaptiv zusätzlich π ↑. Von B nach C: **Stagflation**. Dilemma der Zentralbank. DE 1973–75 vs. 2021–24 (Deflator 6,6/7,3/5,5 vs. 2,7/6,4/6,7/3,1; Wachstum 5,8/0,1/−1,3 vs. 3,9/1,8/−0,9/−0,0).
- **Rolle der Erwartungen:** verankert → Zentralbank setzt r = r_n, π zurück bei π*; adaptiv → vorübergehend r > r_n nötig → Rezession → Disinflation teurer. **Verankerte Erwartungen machen Inflationsbekämpfung billiger.**
- **Taylor-Regel:** **i = r_n + π + 0,5(π − π*) + 0,5(Y − Y_n)/Y_n**; Taylor-Prinzip: π +1 Pp → i +1,5 Pp. Euroraum Okt. 2026: Gesamtinflation 4,0 % → 5,5 %; Kerninflation 2,5 % → 3,25 %; EZB-Einlagesatz 2,50 % (Angebotsschock Energie +20,8 %, Erwartungen verankert, zwei Zinserhöhungen 2026).
- Q19/Q20: Schnabel 2022 („wir müssen handeln“, Lohn-Preis-Spirale verhindern, Erwartungen verankern); Braunberger 2022 (Stagflation, Lehre Ölschock: Bundesbank-Konsequenz → DE Inflation ≤ 7 % vs. Japan 23 %, Italien 19 %, UK 16 %).

### Kapitel 4 – Lange Frist (Q5, Q7 §4, Q12)
**Leitfragen:** Lebensstandard vergleichen? Warum holen manche Länder auf? Rolle von Kapital, Arbeit, technischem Fortschritt? Was kann der Staat tun?
- Wachstum dominiert langfristig; DE BIP/Kopf seit 1900 verneunfacht (Log-Skala; Ereignisse: Weltkriege, Hyperinflation, Große Depression, Wirtschaftswunder, Ölkrisen, Wiedervereinigung, Finanzkrise, COVID).
- **Logarithmische Skala:** gleicher relativer Anstieg = gleicher Abstand (Beispiel 2·1,03^20 = 3,61; 2·1,03^100 = 38,44).
- **Kaufkraftparität (KKP/PPP):** internationaler Dollar; BIP/Kopf 2026: USA 95,2; DE 65,7 (Markt) vs. 78,7 (KKP); Indien 2,7 vs. 13,0 → USA:Indien 35:1 (Markt) vs. 7:1 (KKP). Für Wohlstandsvergleiche immer KKP.
- **70er-Regel:** Verdopplungszeit ≈ 70/g. DE 1,5 % → ~47 Jahre; China 5,5 % → ~13 Jahre.
- Konvergenz: seit 1950 Aufholen (bis 1980), danach abgeflacht; Asien holt auf, viele afrikanische Länder nicht; China seit 2000ern.
- **Determinanten:** BIP/Kopf ← Arbeitsproduktivität (Sachkapital, Humankapital, Wissen/technischer Fortschritt) + Arbeitsvolumen (Erwerbstätige, Arbeitszeit) + institutionelle Rahmenbedingungen.
- **Solow (1956):** Y = F(K, N); konstante Skalenerträge xY = F(xK, xN); abnehmende Grenzerträge; **Y/N = F(1, K/N)** (Kapitalintensität). **Cobb-Douglas:** **Y = A·K^α·N^{1−α}**, **y = A(K/N)^α**. Investitionsquote ↔ BIP/Kopf (positiv, nicht perfekt). Technischer Fortschritt verschiebt Produktionsfunktion nach oben (Solow 1957: 1/8 Kapital, 7/8 Technik).
- **Wachstumszerlegung:** **g_Y ≈ α·g_K + (1−α)·g_N + g_A**; TFP g_A als **Solow-Residuum**. SVR: K +0,9 %, N −0,45 %, TFP +0,3 % → Potenzial ≈ 0,3 % (Demografie bremst).
- **Sparquote bestimmt das Niveau, nicht die Wachstumsrate**; Kapitalakkumulation allein → kein dauerhaftes Wachstum; **dauerhaftes Wachstum = technischer Fortschritt.**
- **Neue (endogene) Wachstumstheorie:** Humankapital, Wissen (positive externe Effekte, Grenzertrag sinkt nicht), Institutionen (Eigentumsrechte, Schutz vor Enteignung ↔ BIP/Kopf), Freihandel, Finanzmärkte.
- Geschichte: Malthusianisches Zeitalter (bis ~1500 Stagnation), 1500–1700 ~0,1 %/Jahr, USA 1820–1900 1,4 %; Wachstum ist ein junges Phänomen. Zukunft: Klimawandel, Ungleichheit, Degrowth-Literatur (Raworth, MacKinnon, Piketty, Mazzucato, Stiglitz/Sen/Fitoussi).

### Kapitel 5 – Offene Volkswirtschaft (Q6, Q7 §5, Q13, Q21)
**Leitfragen:** Aufbau Zahlungsbilanz? Nominaler vs. realer Wechselkurs? Nachfrageschocks und Abwertungen (groß/klein)? Y, i, W im offenen IS-LM? Wirtschaftspolitik bei flexiblen/festen Kursen, Währungsunion, Currency Board?
- **Außenhandelsquote** = (X/Y + IM/Y)/2 · 100 % (Offenheitsgrad). DE Waren-X/IM-Anteile seit 1970 mehr als verdoppelt.
- **Zahlungsbilanz DE 2023:** Leistungsbilanz = Handelsbilanz (Waren) + Dienstleistungen (v.a. Auslandsurlaub) + Primäreinkommen (BIP vs. BNE) + Sekundäreinkommen (Nettotransfers, Entwicklungshilfe) ↔ Kapitalbilanz. **Leistungsbilanzüberschuss = Nettokapitalexport** (Deutschland verleiht Geld ans Ausland). Q21: DE 2016 LB-Überschuss 261 Mrd. € (~9 % BIP), Exporte 1,2 Bio., Importe 920 Mrd.; „Yin und Yang“: Überschuss heißt auch weniger Konsum/Investition im Inland; Netto-Auslandsvermögen 1,8 Bio. € mit schlechter Rendite; Gründe: Demografie, Euro (zu schwacher Wechselkurs, EZB-Niedrigzins), moderate Lohnrunden; Maßnahmen: Investitionen (Infrastruktur, Schulen, Breitband), Dienstleistungsreformen, Unternehmensbesteuerung, Mehrwertsteuersenkung.
- **Nominaler Wechselkurs W:** **Mengennotierung** (EZB): Einheiten Auslandswährung je 1 € (1,10 $/€; „Welche Menge bekomme ich für einen Euro?“). **Preisnotierung** = Kehrwert (0,90 €/$; „Welchen Preis zahle ich für Devisen?“). W ↓ = Abwertung, W ↑ = Aufwertung (Mengennotierung).
- **Realer Wechselkurs:** **W_r = W·P/Pᵃ** (Big Mac: 5 €·1,10/6 $ = 0,92). Reale Aufwertung = inländische Güter relativ teurer. Bei konstanten Preisen bewegen sich W und W_r gleich (kurzfristig, Preise träge).
- **Offener Gütermarkt:** Z = C + I + G + X − IM/W_r; IM = IM(Y, W_r) (+,+); X = X(Yᵃ, W_r) (+,−). **NX = X − IM/W_r**. ZZ flacher als DD.
- **Multiplikator offen:** ΔY = ΔG · 1/(1 − c₁ − b₁ + im₁) (kleiner als geschlossen). Inlandsnachfrage ↑ → Y ↑, NX ↓ (Luxemburg: Importquote 177 %); Auslandsnachfrage ↑ → Y ↑, NX ↑. Große offene VW: Rückwirkung → Multiplikator größer, Koordination (G20 2008).
- **Marshall-Lerner-Bedingung:** reale Abwertung → X ↑, IM-Menge ↓ übersteigen Preiseffekt (1/W_r ↑) → NX ↑ → Y ↑ („beggar thy neighbour“).
- **Zinsparität:** (1 + i_t) = W_t(1 + i_tᵃ)/W_{t+1}ᵉ ⇔ **W_t = (1 + i_t)/(1 + i_tᵃ) · W_{t+1}ᵉ**; Näherung i ≈ iᵃ − (W_{t+1}ᵉ − W_t)/W_t. Beispiel 100 € → 105 € bzw. 110 $ → 115,50 $. i ↑ → Aufwertung; Wᵉ ↑ → Aufwertung; iᵃ ↑ → Abwertung.
- **IS-LM offen (Mundell-Fleming, kleine offene VW):** IS: Y = C(Y−T) + I(Y,i) + G + NX(Y, Yᵃ, (1+i)/(1+iᵃ)·Wᵉ) (Zinskanal + Wechselkurskanal); LM: i = i₀; Devisenmarkt: Zinsparität.
- **Wirkungstabelle:** expansive Geldpolitik (flexibel): i ↓, W ↓, Y ↑, NX ?; kontraktiv: i ↑, W ↑, Y ↓, NX ?; expansive Fiskalpolitik (i konst.): i –, W –, Y ↑, NX ↓; Yᵃ ↑: Y ↑, NX ↑; Geldpolitik bei festem Kurs: i = iᵃ, alles – (wirkungslos, nur Devisenreserven ändern sich).
- **Feste Wechselkurse:** W = W̄ = Wᵉ ⇒ i = iᵃ → Verzicht auf autonome Geldpolitik. Dänische Krone an Euro (±2,25 %). **Währungsunion** (Euro seit 1999/2002, 21 Länder, zuletzt Bulgarien 2026): Vorteile (kein Wechselkursrisiko, Transparenz, glaubwürdige Geldpolitik) / Nachteile (ein Leitzins für alle, kein Wechselkursventil, Anpassung über Löhne/Preise). **Optimaler Währungsraum** (Mundell). **Currency Board** (100 % Devisendeckung; Hongkong seit 1983, Bulgarien 1997–2025, Argentinien 1991–2002 gescheitert).
- Beispiele flexibel: USA, Euroraum, Japan, UK; fest: Dänemark, Hongkong, Bulgarien (bis 2025).

---

## 3. Formel-Landkarte (vollständig; ★ = in Formelsammlung, ◆ = nur Folien/Übung)

| ID | Formel | Kapitel |
|---|---|---|
| F01 ★ | BIP = C + I + G + X − IM | 1 |
| F02 ★ | BIP_t = Σ p_tⁱ q_tⁱ | 1 |
| F03 ★ | Y_t = Σ p_0ⁱ q_tⁱ (Festpreis) | 1 |
| F04 ★ | Y_t = Y_{t−1}·Σp_{t−1}q_t/Σp_{t−1}q_{t−1} (Vorjahrespreis) | 1 |
| F05 ★ | Δx = x_t − x_{t−1} | 1 |
| F06 ★ | g_t = (x_t/x_{t−1} − 1)·100 | 1 |
| F07 ★ | g_{0,n} = (x_n/x_0 − 1)·100 | 1 |
| F08 ★ | ḡ = [(x_n/x_0)^{1/(n−1)} − 1]·100 (geometr. Mittel) | 1 |
| F09 ◆ | Mehrwert = Produktionswert − Vorleistungen | 1 |
| F10 ◆ | BNE = BIP + Saldo Primäreinkommen | 1 |
| F11 ◆ | NNE = BNE − Abschreibungen | 1 |
| F12 ◆ | Volkseinkommen = NNE − (T_ind − Subventionen) | 1 |
| F13 ★ | π_t = (P_t/P_{t−1} − 1)·100 | 1 |
| F14 ★ | P^L = Σp_t q_0 / Σp_0 q_0 | 1 |
| F15 ★ | P^P = Σp_t q_t / Σp_0 q_t | 1 |
| F16 ★ | De_t = BIP_t/Y_t·100 | 1 |
| F17 ★ | L = N + U | 1 |
| F18 ★ | u = U/L | 1 |
| F19 ★ | Erwerbsquote = L/AKP | 1 |
| F20 ◆ | Okun: Δu = 0,12 − 0,21 g_Y (Euroraum) | 1 |
| F21 ★ | Z ≡ C + I + G | 2 |
| F22 ★ | C = c₀ + c₁(Y − T) | 2 |
| F23 ★ | Y = c₀ + c₁(Y−T) + I + G (Gleichgewicht) | 2 |
| F24 ◆ | Y = 1/(1−c₁)·(c₀ + I + G − c₁T) | 2 |
| F25 ★ | ΔY = ΔG/(1−c₁) | 2 |
| F26 ★ | ΔY = ΔT·(−c₁)/(1−c₁) | 2 |
| F27 ◆ | Haavelmo ΔG = ΔT ⇒ ΔY = ΔG | 2 |
| F28 ◆ | Multiplikator mit T = t₁Y: 1/(1 − c₁(1 − t₁)) | 2 |
| F29 ★ | M^d = PY·L(i) | 2 |
| F30 ★ | M^d/PY = L(i) | 2 |
| F31 ★ | M = M^d = PY·L(i) | 2 |
| F32 ★ | i_eff = (NW − P_B)/P_B ⇔ P_B = NW/(1+i_eff) | 2 |
| F33 ★ | ΔM = ΔH·1/(c + θ(1−c)) | 2 |
| F34 ★ | I = I(Y, i) | 2 |
| F35 ★ | S = Y − T − C | 2 |
| F36 ★ | I = S + (T − G) | 2 |
| F37 ★ | IS: Y = C(Y−T) + I(Y,i) + G | 2 |
| F38 ★ | LM: i = i₀ | 2 |
| F39 ★ | ΔY = ΔG/(1 − c₁ − b₁) | 2 |
| F40 ★ | ΔY = ΔT·(−c₁)/(1 − c₁ − b₁) | 2 |
| F41 ★ | WS: W = P^e F(u,z), z.B. W = P^e(1 − αu + z) | 3 |
| F42 ★ | PS: P = (1+μ)W | 3 |
| F43 ★ | 1 − αu_n + z = 1/(1+μ) | 3 |
| F44 ◆ | u_n = [1 + z − 1/(1+μ)]/α; W/P = 1/(1+μ) | 3 |
| F45 ★ | Y_n = N_n = L(1 − u_n) | 3 |
| F46 ◆ | u = u_n + (u − u_n) | 3 |
| F47 ★ | π_t = π_tᵉ + (μ+z) − αu_t | 3 |
| F48 ★ | π_t − π_tᵉ = −α(u_t − u_n) | 3 |
| F49 ★ | π_tᵉ = (1−θ)π* + θπ_{t−1} | 3 |
| F50 ★ | π_t = π* + (μ+z) − αu_t (ursprünglich) | 3 |
| F51 ★ | π_t − π_{t−1} = (μ+z) − αu_t (modifiziert) | 3 |
| F52 ★ | u_n = (μ+z)/α | 3 |
| F53 ★ | −(Y − Y_n)/L = u − u_n | 3 |
| F54 ★ | IS: Y = C(Y−T) + I(Y,r) + G | 3 |
| F55 ★ | LM: r = i − πᵉ, i = i₀ (Fisher) | 3 |
| F56 ★ | PC: π_t − π_tᵉ = (α/L)(Y − Y_n) | 3 |
| F57 ◆ | Taylor: i = r_n + π + 0,5(π − π*) + 0,5(Y−Y_n)/Y_n | 3 |
| F58 ◆ | NAIRU: π − π_{−1} = a − b·u ⇒ u_n = a/b | 3 |
| F59 ★ | Y = F(N, K) | 4 |
| F60 ★ | y = Y/N = F(1, K/N) | 4 |
| F61 ★ | Y = A K^α N^{1−α} | 4 |
| F62 ★ | y = A (K/N)^α | 4 |
| F63 ◆ | g_Y ≈ α g_K + (1−α) g_N + g_A | 4 |
| F64 ◆ | 70er-Regel: T ≈ 70/g | 4 |
| F65 ◆ | Außenhandelsquote = (X/Y + IM/Y)/2·100 | 5 |
| F66 ◆ | Preisnotierung = 1/Mengennotierung | 5 |
| F67 ◆ | W_r = W·P/Pᵃ | 5 |
| F68 ◆ | Z = C + I + G + X − IM/W_r; NX = X − IM/W_r | 5 |
| F69 ◆ | ΔY = ΔG/(1 − c₁ − b₁ + im₁) | 5 |
| F70 ★ | IS offen: Y = C(Y−T) + I(Y,i) + G + NX(Y, Yᵃ, (1+i)/(1+iᵃ)Wᵉ) | 5 |
| F71 ★ | LM offen: i = i₀ | 5 |
| F72 ★ | Zinsparität: (1+i_t) = W_t(1+i_tᵃ)/W_{t+1}ᵉ ⇔ W_t = (1+i_t)/(1+i_tᵃ)·W_{t+1}ᵉ | 5 |
| F73 ◆ | Fester Kurs: W = W̄ = Wᵉ ⇒ i = iᵃ | 5 |
| F74 ◆ | KKP-Kurs = BIP_Ausland in Landeswährung / BIP_Ausland zu Inlandspreisen | 4/5 |

---

## 4. Glossar-Landkarte (Begriffe → Kapitel)

**K1:** Volkswirtschaftliche Gesamtrechnung, Bruttoinlandsprodukt, Bruttonationaleinkommen, Nettonationaleinkommen, Volkseinkommen, Inlandskonzept, Inländerkonzept, Saldo der Primäreinkommen, Bruttowertschöpfung, Mehrwert, Vorleistung, Endverbrauch, Doppelzählung, Entstehungs-/Verteilungs-/Verwendungsseite, Wirtschaftskreislauf, Arbeitnehmerentgelt, Unternehmens- und Vermögenseinkommen, Abschreibungen, Konsum, Bruttoinvestitionen, Anlageinvestitionen, Vorratsveränderungen, Staatskonsum, Transferzahlungen, Exporte, Importe, Nettoexporte/Außenbeitrag, Handelsbilanzüberschuss/-defizit, Nominales BIP, Reales BIP, Festpreismethode, Vorjahrespreismethode/Kettenindex, Basisjahr, Wachstumsrate, geometrisches Mittel, Schattenwirtschaft, NWI, HDI, Inflation, Deflation, Hyperinflation, Preisniveau, Inflationsrate, Preisindex, Laspeyres, Paasche, Warenkorb, Wägungsschema, VPI, HVPI, Kerninflation, BIP-Deflator, Substitutionsverzerrung, hedonischer Preisindex, Geldillusion, kalte Progression, Indexierung, Erwerbspersonen, Erwerbstätige, Erwerbslose, Arbeitslosenquote, Erwerbsquote, Arbeitskräftepotenzial, Nicht-Erwerbsperson, ILO-Methodik, BA-Methodik, Langzeitarbeitslosigkeit, Bestandsgröße, Stromgröße, Okun’sches Gesetz, Spätindikator/Frühindikator, entmutigte Arbeitnehmer.
**K2/Syllabus:** Mikroökonomie, Makroökonomie, Trugschluss der Verallgemeinerung, Konjunktur, Konjunkturzyklus, Rezession, Depression, Keynesianische Theorie, Güternachfrage, Identitäts-/Verhaltensgleichung, Konsumfunktion, autonomer Konsum, marginale Konsumquote, marginale Sparquote, verfügbares Einkommen, Nettosteuern, Gütermarktgleichgewicht, autonome Ausgaben, Multiplikator, Nachfragelücke, Angebotslücke, Sparparadoxon, Fiskalpolitik (expansiv/kontraktiv), Staatsausgabenmultiplikator, Steuermultiplikator, Haavelmo-Theorem, Haushaltsdefizit, Neuverschuldung, Staatsverschuldung, Maastricht-Kriterium, Schuldenbremse, Time Lag, automatische Stabilisatoren, Geld, Warengeld, Rechengeld/Fiatgeld, Geldfunktionen, Geldmenge M1/M2/M3, Bargeld, Sichteinlagen/Giralgeld, Liquidität, Geldnachfrage, Kassenhaltungskoeffizient, Opportunitätskosten, Geldangebot, Zinssteuerung, Leitzins, Offenmarktgeschäfte, Nennwert, Kurs, Effektivverzinsung, Arbitrage, EZB, Eurosystem, EZB-Rat, Preisniveaustabilität, Zinskorridor/Einlagefazilität, Zentralbankunabhängigkeit, Zentralbankgeld/Geldbasis, Mindestreserve, Überschussreserve, Bargeldabzüge, Giralgeldschöpfung, Geldschöpfungsmultiplikator, Transmissionsmechanismus, IS-Kurve, LM-Kurve (MP-Kurve), Investitionsfunktion, marginale Investitionsquote, Ersparnis (privat/staatlich), IS-LM-Gleichgewicht, Liquiditätsfalle/effektive Zinsuntergrenze, Policy-Mix.
**K3:** Produktionspotenzial, Produktionslücke/Outputlücke, natürliche (strukturelle) Arbeitslosigkeit, Sockelarbeitslosigkeit, friktionelle, saisonale, institutionelle, Mismatch-Arbeitslosigkeit, konjunkturelle Arbeitslosigkeit, Reservationslohn, Effizienzlohn, Tarifverhandlungen, Lohnsetzung (WS), Preissetzung (PS), Gewinnaufschlag μ, institutionelle Faktoren z, Nominallohn, Reallohn, Lohnstückkosten, natürliche Arbeitslosenquote, natürliches Beschäftigungsniveau, Strukturreformen, Phillipskurve (ursprünglich, modifiziert/akzelerierend, erwartungsaugmentiert), Inflationserwartungen, fest verankerte Erwartungen, adaptive Erwartungen, Inflationsziel, Zweitrundeneffekte, Lohn-Preis-Spirale, NAIRU, NAWRU, Beveridge-Kurve, PC-Kurve, IS-LM-PC-Modell, Nominalzins, Realzins, Fisher-Gleichung, natürlicher/neutraler Zins, Crowding-out, Neutralität des Geldes, Taylor-Regel, Taylor-Prinzip, Angebotsschock, Ölpreisschock, Stagflation, Disinflation.
**K4:** Wirtschaftswachstum, BIP pro Kopf, logarithmische Skala, Kaufkraftparität, internationaler Dollar, 70er-Regel, Konvergenz, aggregierte Produktionsfunktion, Solow-Modell, konstante Skalenerträge, abnehmende Grenzerträge, Kapitalintensität, Arbeitsproduktivität, Investitionsquote, Sparquote, technischer Fortschritt, Cobb-Douglas, Produktionselastizität, Totale Faktorproduktivität (TFP), Wachstumszerlegung, Solow-Residuum, endogene/neue Wachstumstheorie, Humankapital, Sachkapital, Institutionen, Eigentumsrechte, Malthusianische Falle, Degrowth.
**K5:** Offene Volkswirtschaft, Außenhandelsquote, Zahlungsbilanz, Leistungsbilanz, Handelsbilanz, Dienstleistungsbilanz, Primär-/Sekundäreinkommen, Kapitalbilanz, Nettokapitalexport, Wechselkurs (nominal/real), Mengennotierung, Preisnotierung, Aufwertung/Abwertung, reale Aufwertung, Importfunktion, Exportfunktion, marginale Importquote, Multiplikator offene VW, große/kleine offene VW, Marshall-Lerner-Bedingung, Beggar-thy-neighbour, Zinsparität, Devisenmarkt, Mundell-Fleming-Modell, Zinskanal, Wechselkurskanal, flexible/feste Wechselkurse, Leitwährung, Devisenreserven, Währungsunion, optimaler Währungsraum, Currency Board.

---

## 5. Fragen aus den Folien (vollständig extrahiert)

| ID | Quelle | Frage |
|---|---|---|
| FQ01 | Syllabus F3 | Steigt der Umsatz, wenn eine Tankstelle abends 2 h länger öffnet? |
| FQ02 | Syllabus F3 | Steigt der Umsatz, wenn alle Tankstellen abends 2 h länger öffnen? |
| FQ03 | Syllabus F3 | Geht die Bank pleite, wenn Sie Ihr ganzes Geld abheben? |
| FQ04 | Syllabus F3 | Geht die Bank pleite, wenn alle Kunden ihr ganzes Geld abheben? |
| FQ05 | Syllabus F6 | Was bestimmt das gesamtwirtschaftliche Produktionsniveau? |
| FQ06–FQ12 | K1 F1 | Was ist das BIP / wie berechnet? Nominal vs. real? BIP guter Wohlstandsmaßstab? VPI vs. BIP-Deflator? Warum Inflation? Messung Arbeitslosigkeit? Aussagekraft Arbeitslosenquote? |
| FQ13 | K1 F7 | Schätzfrage: Wie hoch ist das BIP Deutschlands? |
| FQ14 | K1 F12 | Welches Konzept (BIP oder BNE) ist angemessen? |
| FQ15 | K1 F32 | Ist Deflation erstrebenswert? |
| FQ16 | K1 F32 | Indexierung – sinnvoll? |
| FQ17 | K1 F43 | Nennen Sie drei Dinge, die Sie aus dem Video zum VPI gelernt haben. |
| FQ18–FQ24 | K2 F1 | Gleichgewicht Gütermarkt? Fiskalpolitik? Gleichgewicht Geldmarkt? Zinssteuerung? Geschäftsbanken? IS-LM Produktion/Zinsen? Wirkungen Fiskal-/Geldpolitik? |
| FQ25 | K2 F29 | Welche Aufteilung zwischen Geld und Wertpapieren bei i = 0? |
| FQ26 | K2 F32 | Wie kann die Zentralbank den Zins steuern? |
| FQ27 | K2 F34 | Sind unterschiedliche Effektivverzinsungen denkbar? |
| FQ28 | K2 F51 | Warum heißt es „IS“- und nicht „IY“-Kurve? |
| FQ29–FQ33 | K3 F1 | Arten von Arbeitslosigkeit? Lohn-/Preissetzung & u_n? Phillipskurve? Schocks im IS-LM-PC? Geldpolitik & Neutralität? |
| FQ34 | K3 F17 | Was erklärt das WS-PS-Modell – und was nicht? |
| FQ35 | K3 F26 | Wiederholte sich die 1970er-Situation kürzlich? |
| FQ36 | K3 F34 | Warum die natürliche Arbeitslosenquote messen? |
| FQ37 | K3 F52 | Was kann Geldpolitik dauerhaft bewirken? |
| FQ38 | K3 F53 | Wie sollte die Zentralbank auf Inflation und Konjunktur reagieren? |
| FQ39 | K3 F54 | Warum liegt der Leitzins deutlich unter dem Taylor-Zins? |
| FQ40 | K3 F59 | Sind die Inflationserwartungen fest verankert oder adaptiv? |
| FQ41 | K3 F59 | Ist der Schock temporär oder dauerhaft? |
| FQ42–FQ45 | K4 F1 | Lebensstandard vergleichen? Warum holen Länder (nicht) auf? Rolle K, N, Technik? Was kann der Staat tun? |
| FQ46 | K4 F22 | Wachstum auch in Zukunft? |
| FQ47–FQ51 | K5 F1 | Aufbau Zahlungsbilanz? Nominal vs. real? Nachfrageschocks/Abwertung? Y, i, W im offenen IS-LM? Politik flexibel/fest, Währungsunion, Currency Board? |
| FQ52 | K5 F20 | Warum muss sich die Handelsbilanz verbessern (bei Auslandsnachfrage ↑)? |
| FQ53 | Ü5.6 | Wäre ein fester Wechselkurs zwischen Euro und US-Dollar sinnvoll? |

---

## 6. Klausuranalyse (4 Altklausuren, je 90 Punkte)

### 6.1 Aufgabenübersicht
| Jahr | Aufgabe | Thema | Typ | Pkt |
|---|---|---|---|---|
| 2022 | 1 | 10× Richtig/Falsch mit Begründung (alle Kapitel) | R/F | 20 |
| 2022 | 2 | Nominal/real BIP, Deflator, Laspeyres vs. Paasche, Grenzen BIP | Rechnen + Verbal | 25 |
| 2022 | 3 | IS-LM (Geldmengensteuerung, LM steigend), G ↑, offene VW mit NX | Rechnen | 25 |
| 2022 | 4 | AS-AD: Ölpreisanstieg (WS, PS, IS, LM, AD, AS) | Grafik + Verbal | 20 |
| 2023 | 1 | Wirtschaftskreislauf (Zahlen), BIP vs. BNE, Pendler-Beispiele | Kreislauf + Verbal | 25 |
| 2023 | 2 | IS-LM Zinssteuerung: Zinssenkung, G ↑ | Rechnen | 15 |
| 2023 | 3 | IS-LM-PC: G ↑, verankert vs. adaptiv, Zentralbankreaktion | Grafik + Verbal | 20 |
| 2023 | 4 | Offene VW: expansive Geldpolitik flexibel vs. fest | Grafik + Verbal | 15 |
| 2023 | 5 | 10× R/F (1,5 P.) | R/F | 15 |
| 2024 | 1 | BIP Entstehung (Endverbrauch, Mehrwert), Verteilung, Verwendung | Rechnen + Verbal | 15 |
| 2024 | 2.1 | Gütermarkt: Steuersenkung bei ausgegl. Haushalt, Haavelmo, Grenzen Fiskalpolitik | Rechnen + Verbal | 15 |
| 2024 | 2.2 | Giralgeldschöpfung T-Konten, Multiplikator, Bargeldabhebung | Rechnen + Verbal | 10 |
| 2024 | 3 | Cobb-Douglas, Geburtenrückgang, Politikmaßnahmen, neue Wachstumstheorie | Rechnen + Verbal | 15 |
| 2024 | 4 | Offene VW: expansive Geldpolitik flexibel/fest, Länderbeispiele, Vor-/Nachteile | Grafik + Verbal | 20 |
| 2024 | 5 | 10× R/F | R/F | 15 |
| 2025 | 1 | Wirtschaftskreislauf (Zahlen), ILO vs. BA, Arbeitsmarktstatus 4 Personen | Kreislauf + Verbal | 25 |
| 2025 | 2 | Gütermarkt: Haavelmo, Steuersenkung bei ausgegl. Haushalt, Grenzen | Rechnen + Verbal | 15 |
| 2025 | 3 | IS-LM-PC: G ↑, verankert vs. adaptiv | Grafik + Verbal | 15 |
| 2025 | 4.1 | Kaufkraftparität Spanien/Polen | Rechnen + Verbal | 10 |
| 2025 | 4.2 | Wachstumsdynamik (Tabelle), Konvergenz, Ursachen | Verbal | 10 |
| 2025 | 5 | 10× R/F | R/F | 15 |

### 6.2 Punkte je Kapitel (inkl. Zuordnung der R/F-Items)
| Kapitel | 2022 | 2023 | 2024 | 2025 | Ø Punkte | Anteil |
|---|---|---|---|---|---|---|
| K1 Indikatoren | 29,0 | 29,5 | 21,0 | 29,5 | **27,3** | **30 %** |
| K2 Kurze Frist | 21,0 | 18,0 | 29,5 | 21,0 | **22,4** | **25 %** |
| K3 Mittlere Frist | 24,0 | 23,0 | 0,0 | 18,0 | **16,3** | **18 %** |
| K4 Lange Frist | 0,0 | 0,0 | 16,5 | 21,5 | **9,5** | **11 %** |
| K5 Offene VW | 16,0 | 19,5 | 23,0 | 0,0 | **14,6** | **16 %** |

### 6.3 Wiederkehrende Muster
1. **Richtig/Falsch-Block** in **jeder** Klausur (15–20 P.). Wiederholte Aussagen: „BIP 2021 = 3,57 Billionen €“ (2022 als *Millionen* → falsch, 2023 *Billionen* → richtig); „BIP immer größer als BNE“ (2024, 2025 → falsch); „Inflation nützt Gläubigern/Schuldnern“ (2024 falsch, 2025 richtig); „Zentralbank weitet Geldangebot aus, indem sie Wertpapiere verkauft/ankauft“ (2022 verkauf → reduzieren richtig; 2024 verkauft → ausweiten falsch; 2025 ankauft → richtig); „I = S als alternativer Ansatz“ (2024, 2025 → richtig); „Reale Aufwertung = inländische Güter relativ teurer“ (2023, 2024 → richtig); „Multiplikator wird mit Öffnung größer/kleiner“ (2023 größer → falsch, 2024 kleiner → richtig); „ΔI bzw. ΔG um 1 → Y um 1“ (2022, 2024 → falsch, Multiplikator).
2. **Wirtschaftskreislauf mit Zahlen** (2023, 2025; Übung Ü1.3) – identische Struktur, nur Zahlen geändert.
3. **Gütermarkt-Multiplikator & Haavelmo** (2024, 2025; Ü2.3) – identische Struktur.
4. **IS-LM-PC: Staatsausgabenerhöhung, verankerte vs. adaptive Erwartungen, Zentralbank in t+4** (2023, 2025; Ü3.7).
5. **Offene VW: expansive Geldpolitik flexibel vs. fester Wechselkurs** (2023, 2024; Ü5.6).
6. **IS-LM-Berechnung** (2022, 2023; Ü2.9; Folien-Beispiel).
7. **BIP-Berechnung nach Entstehung/Verteilung** (2024; Ü1.1), **nominal/real/Deflator/Laspeyres** (2022; Ü1.6, Ü1.9), **BIP vs. BNE-Pendlerbeispiele** (2023; Ü1.4), **ILO vs. BA + Statuszuweisung** (2025; Ü1.12).
8. **Lange Frist** erst seit 2024 geprüft (Cobb-Douglas 2024 ≈ Ü4.2; KKP + Wachstumstabelle 2025 ≈ Ü4.1).
9. Fast jede Aufgabe = Übungsaufgabe mit geänderten Zahlen → **Übungsblätter sind der beste Prädiktor.**
10. Modellwechsel: 2022 noch AS-AD und LM mit Geldmengensteuerung; seit 2023 Zinssteuerung (LM horizontal) und IS-LM-PC (aktueller Folienstand WiSe 26/27).

### 6.4 Aufgabentypen & Schwierigkeit
| Typ | Anteil Ø | Schwierigkeit |
|---|---|---|
| Rechenaufgaben (BIP, Multiplikator, IS-LM, Geldschöpfung, Cobb-Douglas, KKP) | ~40 % | mittel |
| Grafik + Verbal (IS-LM-PC, Mundell-Fleming, AS-AD) | ~25 % | schwer |
| Verbale Erklärungen (BIP vs. BNE, ILO/BA, Grenzen Fiskalpolitik, Wachstum) | ~17 % | leicht–mittel |
| Richtig/Falsch mit Begründung | ~18 % | leicht–mittel |

### 6.5 Häufigste Formeln in Klausuren
1. Gütermarktgleichgewicht + Multiplikatoren (F23–F27) – 4/4 Klausuren (direkt oder R/F)
2. BIP = C + I + G + X − IM (F01) inkl. Kreislauf – 4/4
3. IS-Kurve (F37) / LM (F38) – 3/4
4. Nominal/real/Deflator/Laspeyres (F02, F03, F14, F16) – 2/4
5. Phillipskurve/PC (F47–F56, verbal-grafisch) – 3/4
6. Zinsparität (F72, grafisch) – 3/4
7. Geldschöpfungsmultiplikator (F33) – 1/4 (+ R/F Offenmarkt 3/4)
8. Cobb-Douglas (F61, F62) – 1/4; KKP (F74) – 1/4

### 6.6 Musterlösungen der Rechenaufgaben (selbst berechnet und geprüft)
- **2022 A2:** nominal 246 / 294 / 298; real (2019) 246 / 307 / 368; Deflator 100 / 95,77 / 80,98; Laspeyres 2021 = (10·15 + 8·12)/246 = 1,0000 (Inflation 0 %) vs. Deflator −19,02 % → Paasche gewichtet Konsumgüter (Preis ↓, Menge ↑) stärker.
- **2022 A3:** IS Y = 320 − 4.000i, LM Y = 50 + 2.000i → i = 4,5 %, Y = 140; G = 140: IS Y = 560 − 4.000i → i = 8,5 %, Y = 220, ΔY = 80. Offen (NX = −2,5 − 0,1Y): alt Y = 129,69 (i = 3,98 %), neu Y = 204,69 (i = 7,73 %), ΔY = 75 < 80 (Importleck).
- **2023 A1:** BIP = 3.000; IM = 1.000; T = 1.000; Nettosteuern 500; Defizit 50; Kapitalimporte 100; Nettokapitalexport 500 = NX.
- **2023 A2:** IS Y = 1.250 − 5.000i → Y = 750; i = 5 % → Y = 1.000 (+250); G = 250 → Y = 1.500 (+750).
- **2024 A1:** BIP = 100 (Endverbrauch) = 35 + 15 + 50 (Mehrwerte) = 75 Löhne + 25 Gewinne (10 + 5 + 10).
- **2024 A2.1:** Y = 300; T = G = 45 → 295 (−5); G = T = 55 → 305 (+5).
- **2024 A2.2:** Multiplikator 25,25; Giralgeld 1.237.373,74 €.
- **2024 A3:** Y = 300, y = 6; N = 40 → Y = 268,33, y = 6,71; Y konstant: K = 250 oder A = 3,354.
- **2025 A1:** BIP = 3.240; IM = 1.250; T = 890; Defizit 280; Kapitalimporte 400; Nettokapitalexport 400 = NX.
- **2025 A2:** Y = 350; G = T = 110 → 360 (+10); T = G = 90 → 340 (−10).
- **2025 A4.1:** Spanien 8.000 €; Polen 13.000 Zł; Marktkurs 2.600 € = 32,5 %; KKP 5.200 € = 65 %; KKP-Kurs 2,5 Zł/€.

---

## 7. Lernpfad (Lernpsychologie)
1. **Woche 1:** K1 (30 % der Punkte, leicht) → Kreislauf, BIP-Rechnungen, VPI, ILO/BA.
2. **Woche 2:** K2 Gütermarkt + Multiplikator/Haavelmo, Geldmarkt + Geldschöpfung, IS-LM-Rechnung.
3. **Woche 3:** K3 WS-PS, Phillipskurve (Modul), IS-LM-PC-Lösungsschema + Pfeiltabellen.
4. **Woche 4:** K5 Zinsparität + Mundell-Fleming-Grafiken; K4 Cobb-Douglas, KKP, Wachstumszerlegung.
5. **Woche 5:** Probeklausuren unter Zeitdruck, Spaced Repetition der R/F-Aussagen und Formeln.

Prinzipien: Retrieval Practice (Quiz vor Lesen), Spaced Repetition (SM-2), Interleaving (gemischte Probeklausuren), Worked Examples → Fading (erst Musterlösung, dann eigene Rechnung), Dual Coding (Grafiken zu jedem Modell).
