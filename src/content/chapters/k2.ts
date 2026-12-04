import type { ChapterContent } from "../types";

const md = String.raw;

export const kurzeFrist: ChapterContent = {
  slug: "kurze-frist",
  number: 2,
  title: "Kurze Frist",
  subtitle: "Gütermarkt, Geldmarkt und IS-LM-Modell",
  source: "Kapitel 2 (02.pdf), Folien 1–68; Blanchard/Illing Kap. 3–5; Übungsblatt 2 (mit Lösung)",
  intro: md`In der **kurzen Frist** (< 1 Jahr) sind Preise träge, und die Produktion passt sich der **Nachfrage** an. Wir bauen das Modell in drei Schritten: **Gütermarkt** (Konsumfunktion, Multiplikator, Fiskalpolitik) → **Geldmarkt** (Geldnachfrage, Zinssteuerung, Geschäftsbanken) → **IS-LM-Modell** (simultanes Gleichgewicht). Mit ≈ 22 von 90 Punkten (25 %) das zweitwichtigste Kapitel – und das mit den meisten **Rechenaufgaben**.`,
  objectives: [
    "Konsumfunktion, marginale Konsum- und Sparquote erklären",
    "Das Gütermarktgleichgewicht berechnen und im 45°-Diagramm darstellen",
    "Staatsausgaben- und Steuermultiplikator anwenden, Haavelmo-Theorem herleiten",
    "Grenzen der Fiskalpolitik und automatische Stabilisatoren erläutern",
    "Geldnachfrage, Geldfunktionen und Geldmengen erklären",
    "Kurs-Zins-Beziehung und Offenmarktgeschäfte erklären",
    "Multiple Giralgeldschöpfung mit T-Konten durchrechnen",
    "IS- und LM-Kurve herleiten, das IS-LM-Gleichgewicht berechnen",
    "Wirkungen von Fiskal- und Geldpolitik grafisch und verbal darstellen",
  ],
  sections: [
    {
      slug: "guetermarkt",
      title: "Güternachfrage und Konsumfunktion",
      body: md`Keynes (1883–1946): Die Ursache kurzfristiger Schwankungen ist die **Schwankung der gesamtwirtschaftlichen Güternachfrage**. Die Weltwirtschaftskrise der 1930er-Jahre war der Ausgangspunkt der modernen Makroökonomie.

### Güternachfrage
$$Z \equiv C + I + G + X - IM \qquad (\text{geschlossen: } Z \equiv C + I + G)$$
Das ist eine **Identitätsgleichung** (gilt per Definition). Die Konsumfunktion ist eine **Verhaltensgleichung**.

### Konsumfunktion
$$C = c_0 + c_1 (Y - T), \qquad c_0 > 0,\; 0 < c_1 < 1$$
- $Y - T = Y_D$: **verfügbares Einkommen** (Einkommen minus Nettosteuern; $T$ = Steuern minus Transfers)
- $c_0$: **autonomer Konsum** – Konsum bei verfügbarem Einkommen null („Entsparen“), Achsenabschnitt
- $c_1$: **marginale Konsumquote** – um wie viel steigt der Konsum, wenn $Y_D$ um 1 € steigt? Positiv, aber < 1 (Rest wird gespart). Schätzung Deutschland: $c_1 \approx 0{,}68$
- $1 - c_1$: **marginale Sparquote**

Investitionen $I = \bar I$ zunächst exogen; $G$ und $T$ exogen (Fiskalpolitik).`,
      keyPoints: [
        "Z ≡ C + I + G (+ X − IM)",
        "C = c₀ + c₁(Y − T)",
        "Verfügbares Einkommen = Einkommen − Steuern + Transfers",
      ],
    },
    {
      slug: "gleichgewicht-multiplikator",
      title: "Gütermarktgleichgewicht und Multiplikator",
      body: md`**Gleichgewicht:** Produktion = Nachfrage, $Y = Z$. Da Einkommen = Produktion, steht $Y$ für beides:
$$Y = c_0 + c_1(Y - T) + \bar I + G$$
Auflösen nach $Y$:
$$Y = \underbrace{\frac{1}{1-c_1}}_{\text{Multiplikator}}\;\underbrace{\left(c_0 + \bar I + G - c_1 T\right)}_{\text{autonome Ausgaben}}$$

### 45°-Diagramm
Die Nachfragegerade $ZZ$ hat Steigung $c_1 < 1$ und Achsenabschnitt = autonome Ausgaben. Das Gleichgewicht liegt im Schnittpunkt mit der 45°-Linie ($Y = Z$).
- **Links** vom Gleichgewicht: Nachfrage > Produktion → **Lagerabbau**, Produktionsausweitung (Angebotslücke / inflatorische Lücke, unerwartete Gewinne)
- **Rechts**: Produktion > Nachfrage → **Lageraufbau**, Produktionseinschränkung (Nachfragelücke / deflatorische Lücke, unerwartete Verluste)

### Der Multiplikatoreffekt
Steigen die autonomen Ausgaben um 1 Mrd. €, steigt $Y$ um $\frac{1}{1-c_1}$ Mrd. € (bei $c_1 = 0{,}6$: 2,5 Mrd. €). Wirkungskette als **geometrische Reihe**:
$$\Delta Y = \Delta + c_1\Delta + c_1^2\Delta + \dots = \frac{1}{1-c_1}\Delta$$
Nachfrage ↑ → Produktion ↑ → Einkommen ↑ → Konsum ↑ → Produktion ↑ … **Achtung:** Das gilt auch nach unten!

**Praxis Finanzkrise USA:** Obwohl das verfügbare Einkommen leicht stieg, brach der Konsum dauerhafter Güter ein ($c_0$ ↓) – aus Furcht vor einer neuen Depression. **Erwartungen spielen eine große Rolle.**

### Rechenbeispiel (Ü2.2)
$C = 160 + 0{,}6(Y - T)$, $I = 150$, $G = 150$, $T = 100$:
$Y = 160 + 0{,}6(Y - 100) + 150 + 150 \Rightarrow 0{,}4Y = 400 \Rightarrow$ **$Y = 1.000$**.
- $c_1' = 0{,}5$ → $0{,}5Y = 410$ → $Y = 820$ (**Sparparadoxon**: mehr Sparen senkt das Einkommen aller)
- $I' = 110$ → $Y = 900$; alternativ $\Delta Y = -40\cdot 2{,}5 = -100$`,
      keyPoints: [
        "Y = 1/(1−c₁) · autonome Ausgaben",
        "Multiplikator > 1, weil Einkommen erneut Nachfrage erzeugt",
        "Sparparadoxon: c₁ ↓ → Y ↓",
      ],
    },
    {
      slug: "fiskalpolitik",
      title: "Fiskalpolitik: Multiplikatoren, Haavelmo, Grenzen",
      body: md`**Fiskalpolitik** = Entscheidungen über **Staatsausgaben $G$ und Steuern $T$** (nicht zu verwechseln mit Geldpolitik!).
- Expansiv: $\Delta G > 0$ oder $\Delta T < 0$; kontraktiv: $\Delta G < 0$ oder $\Delta T > 0$; i. d. R. **antizyklisch**
- Haushalt: $G = T$ ausgeglichen, $G > T$ **Defizit**, $G < T$ Überschuss

### Multiplikatoren
$$\Delta Y = \Delta G\,\frac{1}{1-c_1} \qquad\qquad \Delta Y = \Delta T\,\frac{-c_1}{1-c_1}$$
Steuern wirken schwächer, weil sie nur über das verfügbare Einkommen und die Konsumneigung auf die Nachfrage wirken; Staatsausgaben sind **direkt** nachfragewirksam.

### Haavelmo-Theorem (Klausur 2024 und 2025!)
Steuerfinanzierte Ausgabenerhöhung $\Delta G = \Delta T$:
$$\Delta Y = \Delta G\frac{1}{1-c_1} + \Delta G\frac{-c_1}{1-c_1} = \Delta G\,\frac{1-c_1}{1-c_1} = \Delta G$$
**Der Multiplikator eines ausgeglichenen Budgets ist 1.** Eine parallele Ausweitung von Ausgaben und Steuern ist expansiv; eine Steuersenkung bei ausgeglichenem Haushalt ($\Delta T = \Delta G < 0$) ist **kontraktiv**.

> **Ü2.3:** $C = 16 + 0{,}9(Y-T)$, $I = 50$, $G = T = 40$ → $Y = 700$. $G = T = 30$ → $Y = 690$ ($-100 + 90 = -10$). $G = T = 50$ → $Y = 710$ (+10).

### Grenzen aktiver Stabilisierungspolitik
1. **Time Lags:** Rasche Änderung von $G$ oder $T$ ist kaum möglich (Erkennung, Entscheidung, Wirkung) → Risiko **prozyklischer** Wirkung
2. **Unerwünschte Nebenwirkungen**, z. B. Inflation
3. **Asymmetrie:** Expansive Politik in der Rezession ist politisch leichter als Sparen im Aufschwung → hohe **Defizite und Staatsverschuldung**

**Verschuldung:** Neuverschuldung (= Haushaltsdefizit, zusätzliche Schulden) vs. Gesamtverschuldung („Schuldenberg“). Maastricht-Kriterium max. **60 % des BIP** Schuldenstand; Schuldenbremse max. **0,35 % des BIP** strukturelles Defizit des Bundes; Zinsausgabenquote 2023: 8,4 %. Schulden sinnvoll **relativ zum BIP** messen (Tragfähigkeit hängt von der Wirtschaftskraft ab).

### Automatische Stabilisatoren
Einkommensabhängige Steuern ($T = t_1 Y$) und Transfers (Arbeitslosengeld) glätten den Zyklus **ohne politische Entscheidung**:
$$Y = \frac{1}{1 - c_1(1 - t_1)}\,(c_0 + \bar I + G)$$
Der Multiplikator wird **kleiner** – Schocks wirken schwächer.`,
      keyPoints: [
        "ΔY = ΔG/(1−c₁); ΔY = −c₁ΔT/(1−c₁)",
        "Haavelmo: ΔG = ΔT ⇒ ΔY = ΔG",
        "Grenzen: Time Lags, Nebenwirkungen, Verschuldung",
        "Automatische Stabilisatoren verkleinern den Multiplikator",
      ],
    },
    {
      slug: "geld",
      title: "Geld, Geldnachfrage und Zinssteuerung",
      body: md`### Was ist Geld?
- **Warengeld:** Wert = innerer Wert der Ware (Gold, Silber, Zigaretten vor der Währungsreform 1948, Muscheln)
- **Rechengeld (Fiatgeld):** ohne eigenen Wert, vom Staat als Geld bestimmt (Banknoten, Münzen); Akzeptanz durch Gesetz **und Vertrauen**
- **Funktionen:** Zahlungsmittel (statt Naturaltausch), Recheneinheit (Wertmaßstab), Wertaufbewahrungsmittel
- **Geldmenge M1** = Bargeld im Umlauf + Sichteinlagen (Giralgeld); M2, M3 enthalten zusätzlich weniger liquide Einlagen. **Liquidität** = wie leicht ein Vermögensgegenstand zu Geld gemacht werden kann.

### Geldnachfrage
Vermögen wird auf **Geld** (für Transaktionen, keine Zinsen) und **Wertpapiere** (Zinsen $i$, nicht für Transaktionen) aufgeteilt. Der Zins ist der **Preis/Opportunitätskosten der Geldhaltung**.
$$M^d = P\,Y\,L(i) \qquad \frac{\partial M^d}{\partial Y} > 0,\; \frac{\partial M^d}{\partial i} < 0$$
- Nominaleinkommen $PY$ ↑ → $M^d$ steigt **proportional** (Ü2.5: Einkommen −50 % → Geldnachfrage −50 %, unabhängig vom Zins)
- Zins ↑ → $M^d$ ↓ (Wertpapiere attraktiver)
- **Kassenhaltungskoeffizient** $M^d/PY = L(i)$
- **Effektive Zinsuntergrenze** ($i = 0$): Geld und Wertpapiere sind gleich attraktiv → Liquiditätsfalle

> Ü2.5: $M^d = \$Y(0{,}35 - i)$, $\$Y = 60.000$: bei 5 % $M^d = 18.000$, Wertpapiere 42.000; bei 10 % 15.000 / 45.000.

### Geldmarktgleichgewicht und Zinssteuerung
$M = M^d$. Heute üblich ist **Zinssteuerung**: Die Zentralbank setzt den Zielzins $i_0$ und stellt **so viel Geld bereit, wie zu diesem Zins nachgefragt wird** → Geldangebot wird **endogen** bestimmt: $M = \$Y\,L(i_0)$.
- Expansive Geldpolitik: Zins $i_1 \to i_2$ senken → Geldnachfrage und -angebot steigen ($M_1 \to M_2$)
- Steigt die Geldnachfrage (Einkommen ↑) bei konstantem Zins, steigt das Geldangebot automatisch mit`,
      keyPoints: [
        "Geldfunktionen: Zahlungsmittel, Recheneinheit, Wertaufbewahrung",
        "M^d = PY·L(i): steigt mit Einkommen, fällt mit Zins",
        "Zinssteuerung: Zins exogen, Geldmenge endogen",
      ],
    },
    {
      slug: "kurse-offenmarkt-ezb",
      title: "Kurse und Zinsen, Offenmarktgeschäfte, EZB",
      body: md`### Kurse und Zinsen
Festverzinsliches Wertpapier mit **Nennwert** $NW$ (Rückzahlung am Laufzeitende) und **Kurs** $P_B$:
$$i_{eff} = \frac{NW - P_B}{P_B} \qquad\Longleftrightarrow\qquad P_B = \frac{NW}{1 + i_{eff}}$$
Nennwert 100 €: Kurs 96 € → 4 %; 98 € → 2 %; 100 € → 0 %. **Inverse Beziehung:** Je höher der Kurs, desto niedriger die Verzinsung.

Dauerhaft unterschiedliche Effektivverzinsungen sind wegen **Arbitrage** nicht möglich: Ist $i_1 > i_2$, steigt die Nachfrage nach WP1 (Kurs ↑, $i_1$ ↓) und sinkt die nach WP2 (Kurs ↓, $i_2$ ↑). Es entsteht ein einheitlicher **Geldmarktzins (Leitzins)**: $P_B = \frac{NW}{1+i}$.

### Offenmarktgeschäfte (Hauptinstrument)
| | Expansiv (Zinssenkung) | Kontraktiv (Zinserhöhung) |
|---|---|---|
| Zentralbank | **kauft** Wertpapiere, bezahlt mit neu geschaffenem Geld | **verkauft** Wertpapiere, entzieht Geld |
| Geldmenge | ↑ | ↓ |
| Kurse | ↑ | ↓ |
| Zins | ↓ | ↑ |

Bilanz der Zentralbank: Aktiva Wertpapiere (+1 Mrd.) ↔ Passiva Geldmenge (+1 Mrd.).

### Geldpolitik der EZB
- **Eurosystem** = EZB (Frankfurt) + nationale Zentralbanken der 20 (seit 2026: 21) Euroländer
- Vorrangiges Ziel: **Preisniveaustabilität** (Art. 105 Maastricht-Vertrag), konkret mittelfristig **2 % HVPI**
- Beschlussorgan: **EZB-Rat** (Direktorium mit 6 Mitgliedern + alle nationalen Zentralbankpräsidenten), i. d. R. zweimal im Monat
- **Unabhängigkeit**: keine politischen Weisungen, keine Finanzierung von Haushaltsdefiziten (Lehre aus 1923)
- Leitzins und **Zinskorridor** (Einlagefazilität als Untergrenze, Spitzenrefinanzierung als Obergrenze)

**Wirkung auf das Geldangebot (Ü2.7):** EZB kauft Wertpapiere → ↑; Mindestreservesatz ↓ → ↑; Einlagezins ↑ → ↓; Banken halten aus Angst hohe Überschussreserven → ↓; Menschen halten in der Pandemie weniger Bargeld (mehr Sichteinlagen) → ↑.`,
      keyPoints: [
        "Kurs ↑ ⇔ Zins ↓",
        "Expansiv: Zentralbank KAUFT Wertpapiere",
        "EZB-Ziel: Inflation mittelfristig 2 % (HVPI)",
      ],
    },
    {
      slug: "geschaeftsbanken",
      title: "Geschäftsbanken und multiple Giralgeldschöpfung",
      body: md`Im **zweistufigen Bankensystem** entsteht Geld (1) durch die **Zentralbank** (Zentralbankgeld = Bargeld + Reserven der Banken = **Geldbasis $H$**) und (2) durch die **Giralgeldschöpfung** der Geschäftsbanken bei der Kreditvergabe an Private und Staat.

- **Mindestreserve** ($\theta$): Pflichteinlage bei der EZB auf Sichteinlagen (Eurozone $\theta \ge 0{,}01$)
- **Überschussreserve**: frei verfügbares Zentralbankgeld → kann als Kredit vergeben werden
- **Bargeldabzüge** ($c$): Anteil, den Kreditnehmer bar halten (Eurozone $c \approx 0{,}14$)

### Ablauf mit T-Konten (Ü2.8 / Klausur 2024: Einlage 50.000 €, $c = \theta = 2\,\%$)
1. **Bank A:** Sichteinlage 50.000 → Mindestreserve 1.000, **Überschussreserve 49.000** → Kredit 49.000 an Kunde 2.
2. Kunde 2 behält 2 % bar (980 €) und überweist 48.020 € an Kunde 3 bei **Bank B** → Mindestreserve 960,40 €, Überschussreserve **47.059,60 €** → Kredit an Kunde 4.
3. Kunde 4 behält 941,19 € bar, überweist 46.118,41 € an Kunde 5 bei **Bank C** → Mindestreserve 922,37 €, Überschussreserve 45.196,04 € … usw.

### Geldschöpfungsmultiplikator
$$\Delta M = \Delta H\,\frac{1}{c + \theta(1-c)}$$
- Ü2.8: $\frac{1}{0{,}02 + 0{,}02\cdot 0{,}98} = \frac{1}{0{,}0396} = 25{,}25$ → $49.000 \cdot 25{,}25 = $ **1.237.373,74 €**
- Folienbeispiel: $c = 1/3$, $\theta = 1/4$ → $\frac{1}{1-0{,}5} = 2$ → max. Kreditsumme $3.000$ bei Überschussreserve 1.500
- Eurozone: $\frac{1}{0{,}14 + 0{,}01\cdot 0{,}86} = 6{,}73$ – steigt das Zentralbankgeld um 1 €, steigt die Geldmenge um 6,73 €

Der Prozess endet, wenn die ursprüngliche Überschussreserve vollständig durch Bargeldabzüge und Mindestreserven gebunden ist.

**Umgekehrter Fall (Klausur 2024 c):** Hebt Kunde 1 50.000 € bar ab, sinken die Einlagen von Bank A; sie muss Kredite fällig stellen → Einlagen bei anderen Banken sinken → **multiple Kreditkontraktion**, Kreditzinsen steigen (negativer externer Effekt – Grund für Staatseingriffe in Finanzkrisen). Alternativ: Bank wirbt Einlagen ein, leiht bei anderen Banken oder refinanziert sich bei der Zentralbank.

### Geldmarktgleichgewicht mit Banken
Angebot an Zentralbankgeld $H$ = Nachfrage nach Zentralbankgeld = Bargeldnachfrage $cM^d$ + Reservenachfrage $\theta(1-c)M^d$.

### Transmissionsmechanismus (Zinskanal/Kreditmarkt)
Zinssenkung bzw. Liquiditätspolitik → Bankenliquidität ↑, Refinanzierungskosten ↓, Geldmarktzinsen ↓ → Kreditzinsen ↓ → Kreditnachfrage ↑ (C ↑, I ↑, S ↓) → **Produktion und Beschäftigung ↑** (reale Effekte) bzw. **Preisniveau ↑** (monetäre Effekte). „Nicht das Geld geht in die Läden und kauft ein, sondern die Wirtschaftssubjekte.“`,
      keyPoints: [
        "Multiplikator = 1/(c + θ(1−c))",
        "Überschussreserve = Einlage − Mindestreserve",
        "Bargeldabhebung → multiple Kreditkontraktion",
      ],
    },
    {
      slug: "is-lm",
      title: "IS-LM-Modell",
      body: md`### IS-Kurve (Gütermarkt)
Investitionen hängen nun ab von **Absatz** $Y$ (+) und **Zins** $i$ (−): $I = I(Y, i)$, z. B. $I = d_0 + b_1 Y - d_1 i$.
$$\text{IS: } Y = C(Y - T) + I(Y, i) + G$$
**Fallend:** $i \downarrow \Rightarrow I \uparrow \Rightarrow Z \uparrow \Rightarrow Y \uparrow$ (Multiplikator).

**Warum „IS“?** Gleichgewicht alternativ als **Investition = Ersparnis**: private Ersparnis $S = Y - T - C$; aus $Y = C + I + G$ folgt
$$I = S + (T - G)$$
Investitionen = private + staatliche Ersparnis (bei $G = T$: $I = S$).

### LM-Kurve (Geldmarkt)
$\frac{M}{P} = Y\,L(i)$ – reales Geldangebot = reale Geldnachfrage. Bei **Zinssteuerung** legt die Zentralbank $i$ fest und passt das Geldangebot an:
$$\text{LM: } i = i_0 \quad\text{(horizontale Gerade, auch „MP-Kurve“)}$$
**Achtung R/F 2025:** Entlang der horizontalen LM-Kurve ist das reale Geldangebot **nicht** konstant – es steigt mit $Y$.

### Gleichgewicht
Nur im **Schnittpunkt** von IS und LM sind Güter- und Geldmarkt simultan im Gleichgewicht.

### Rechenbeispiel (Folie 57–60)
$C = 80 + 0{,}8(Y-T)$, $I = 150 + 0{,}1Y - 1.000i$, $G = T = 100$, $i_0 = 10\,\%$, $P = 1$.
- IS: $Y = 80 + 0{,}8(Y-100) + 150 + 0{,}1Y - 1.000i + 100 \Rightarrow 0{,}1Y = 250 - 1.000i \Rightarrow$ **$Y = 2.500 - 10.000i$**
- LM: $i = 0{,}10$ → **$Y = 1.500$**
- $G' = 250$ (kreditfinanziert): $Y = 4.000 - 10.000i$ → **$Y' = 3.000$**, $\Delta Y = 1.500 = 150\cdot\frac{1}{1-0{,}8-0{,}1}$
- Grafisch: $i = 0{,}25 - 0{,}0001Y$ (Achsenabschnitt 25 %), Steigung −0,0001; IS′ parallel nach rechts (Achsenabschnitt 40 %)

Multiplikatoren bei einkommensabhängigen Investitionen:
$$\Delta Y = \Delta G\frac{1}{1-c_1-b_1}\qquad \Delta Y = \Delta T\frac{-c_1}{1-c_1-b_1}$$

### Wirtschaftspolitik im IS-LM
| Maßnahme | Kurve | Produktion |
|---|---|---|
| Steuererhöhung / -senkung | IS nach links / rechts | sinkt / steigt |
| Staatsausgabenerhöhung / -senkung | IS nach rechts / links | steigt / sinkt |
| Zinserhöhung / -senkung | LM nach oben / unten | sinkt / steigt |

- **Expansive Fiskalpolitik:** $G \uparrow \Rightarrow Z \uparrow \Rightarrow Y \uparrow\uparrow$ [$Y \uparrow \Rightarrow C \uparrow, I \uparrow \Rightarrow Z \uparrow \Rightarrow Y \uparrow$]; um den Zins zu halten, weitet die Zentralbank das Geldangebot aus.
- **Expansive Geldpolitik:** $i \downarrow \Rightarrow I \uparrow \Rightarrow Z \uparrow \Rightarrow Y \uparrow\uparrow$ (Bewegung **entlang** der IS-Kurve).
- **Liquiditätsfalle** ($i = 0$): Der Zins kann nicht weiter gesenkt werden → Geldpolitik wirkungslos, **nur Fiskalpolitik** hilft (Ü2.10).

### Policy-Mix: Rezession 2001
Starker Investitionsrückgang (Dotcom-Blase). **USA:** aggressive expansive Fiskal- **und** Geldpolitik → rasche Erholung (Produktion fiel nur auf $Y_2$ statt $Y_1$). **Euroraum/Deutschland:** schwache fiskalische Impulse, zögerliche EZB → längerer Einbruch.

### Konjunkturursachen
**Endogen:** psychologische Aspekte (Erwartungen, Stimmungen), monetäre Größen (Zinsen, Löhne, Gewinne), reale Größen (Konsum, Investitionen). **Exogen:** Krisen (Rohstoffknappheit, Naturkatastrophen, Pandemien), Innovationen, falsche Dosierung der Wirtschaftspolitik.`,
      keyPoints: [
        "IS fällt: Zins ↓ → Investitionen ↑ → Y ↑",
        "LM bei Zinssteuerung horizontal: i = i₀",
        "I = S + (T − G)",
        "Fiskalpolitik verschiebt IS, Geldpolitik LM",
      ],
    },
  ],
  summary: [
    "Kurzfristig bestimmt die Nachfrage die Produktion; Produktion = Einkommen; Einkommen bestimmt die Nachfrage.",
    "Gleichgewichtsproduktion = Multiplikator 1/(1−c₁) × autonome Ausgaben.",
    "Mehr Konsumentenvertrauen, Investitionen, Staatsausgaben, Nettoexporte oder Steuersenkungen erhöhen kurzfristig die Produktion.",
    "Haavelmo-Theorem: Ein steuerfinanzierter Ausgabenanstieg erhöht Y genau um ΔG.",
    "Die Zentralbank bestimmt kurzfristig den Leitzins; die Geldmenge passt sich bei Zinssteuerung endogen an.",
    "Expansive Offenmarktpolitik: Zentralbank kauft Wertpapiere → Kurse ↑, Zins ↓.",
    "Geschäftsbanken schöpfen Giralgeld: ΔM = ΔH/(c + θ(1−c)).",
    "IS fällt, LM ist horizontal; Fiskalpolitik verschiebt IS, Geldpolitik verschiebt LM.",
  ],
  exam: {
    share: 0.25,
    avgPoints: 22.4,
    note: "IS-LM-Rechnung (2022, 2023), Gütermarkt mit Haavelmo (2024, 2025), Giralgeldschöpfung (2024) und viele R/F-Aussagen (Multiplikator, Offenmarktgeschäfte, I = S, LM-Kurve).",
  },
};
