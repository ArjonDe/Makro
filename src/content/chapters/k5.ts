import type { ChapterContent } from "../types";

const md = String.raw;

export const offeneVolkswirtschaft: ChapterContent = {
  slug: "offene-volkswirtschaft",
  number: 5,
  title: "Offene Volkswirtschaft",
  subtitle: "Zahlungsbilanz, Wechselkurse, Zinsparität und Mundell-Fleming",
  source: "Kapitel 5 (Offene Volkswirtschaft), Folien 1–40; FAZ „Leistungsbilanzüberschuss“ (2017); Blanchard/Illing Kap. 17–20; Übungsblatt 5",
  intro: md`Deutschland ist eine der offensten Volkswirtschaften der Welt. In diesem Kapitel erweitern wir die Modelle um **Exporte, Importe und Kapitalströme**: Wir lesen die **Zahlungsbilanz**, unterscheiden **nominalen und realen Wechselkurs**, leiten die **Zinsparität** her und analysieren Geld- und Fiskalpolitik im **offenen IS-LM-Modell (Mundell-Fleming)** bei **flexiblen und festen Wechselkursen**. Klausurklassiker: **expansive Geldpolitik bei flexiblem vs. festem Wechselkurs** (2023: 15 P., 2024: 20 P.).`,
  objectives: [
    "Den Offenheitsgrad mit der Außenhandelsquote messen",
    "Die Zahlungsbilanz mit Leistungs- und Kapitalbilanz aufbauen und Transaktionen buchen",
    "Mengen- und Preisnotierung unterscheiden, Auf- und Abwertungen erkennen",
    "Den realen Wechselkurs berechnen und interpretieren",
    "Den Multiplikator der offenen Volkswirtschaft berechnen und die Wirkung von In- und Auslandsnachfrage erklären",
    "Die Marshall-Lerner-Bedingung erklären",
    "Die Zinsparität herleiten und anwenden",
    "Geld- und Fiskalpolitik im Mundell-Fleming-Modell bei flexiblen und festen Wechselkursen grafisch analysieren",
    "Vor- und Nachteile fester Wechselkurse, Währungsunion und Currency Board bewerten",
  ],
  sections: [
    {
      slug: "offenheit-zahlungsbilanz",
      title: "Offenheit und Zahlungsbilanz",
      body: md`Drei Dimensionen der Offenheit: **Gütermärkte** (Handel), **Finanzmärkte** (Kapitalverkehr), **Faktormärkte** (Migration, Direktinvestitionen).

### Außenhandelsquote (Offenheitsgrad)
$$\text{Außenhandelsquote} = \frac{\frac{X}{Y} + \frac{IM}{Y}}{2}\cdot 100\,\%$$
Die Anteile von Warenexporten und -importen am BIP haben sich in Deutschland seit 1970 mehr als verdoppelt.

### Zahlungsbilanz
Die Zahlungsbilanz erfasst **alle ökonomischen Transaktionen** zwischen Inländern und Ausländern in einer Periode.

**Leistungsbilanz** =
- **Handelsbilanz** (Warenexporte − Warenimporte)
- \+ **Dienstleistungsbilanz** (Deutschland negativ, v. a. wegen Auslandsurlauben)
- \+ **Primäreinkommen** (grenzüberschreitende Arbeits- und Kapitaleinkommen; Differenz zwischen BIP und BNE)
- \+ **Sekundäreinkommen** (laufende Übertragungen ohne Gegenleistung: Entwicklungshilfe, EU-Beiträge, Überweisungen von Gastarbeitern)

**Kapitalbilanz** (Finanzierungsseite): Nettoerwerb von Forderungen gegenüber dem Ausland.

> **Leistungsbilanzüberschuss = Nettokapitalexport.** Wer mehr verkauft als kauft, erhält Forderungen gegenüber dem Ausland – er **verleiht Geld ans Ausland**. Leistungsbilanz + Kapitalbilanz (+ Restposten) ergeben null.

### Buchungsbeispiel (Ü5.1)
Handelsbilanz +120, Dienstleistungen −60, Primäreinkommen −60, Sekundäreinkommen −6 → **Leistungsbilanz −6** → Kapitalbilanz −6 = **Nettokapitalimport** (das Inland verschuldet sich gegenüber dem Ausland).

### Deutschlands Leistungsbilanzüberschuss (FAZ 2017)
- 2016: Überschuss **261 Mrd. €** (≈ 9 % des BIP); Exporte 1,2 Billionen €, Importe 920 Mrd. €
- **„Yin und Yang“:** Ein Überschuss bedeutet auch, dass im Inland weniger konsumiert und investiert wird, als produziert wird. Das Netto-Auslandsvermögen (≈ 1,8 Billionen €) wirft eher schlechte Renditen ab.
- Gründe: **Demografie** (Sparen für das Alter), der **Euro** (für Deutschland zu schwacher Wechselkurs) und die **Niedrigzinsen der EZB**, **moderate Lohnabschlüsse**
- Maßnahmen gegen den Überschuss: öffentliche **Investitionen** (Infrastruktur, Schulen, Breitband), Reformen im Dienstleistungssektor, Unternehmensbesteuerung, Senkung der Mehrwertsteuer`,
      keyPoints: [
        "Außenhandelsquote = (X/Y + IM/Y)/2",
        "Leistungsbilanz = Handel + Dienstleistungen + Primär- + Sekundäreinkommen",
        "LB-Überschuss = Nettokapitalexport",
      ],
    },
    {
      slug: "wechselkurse",
      title: "Nominaler und realer Wechselkurs",
      body: md`### Nominaler Wechselkurs $W$
- **Mengennotierung** (EZB-Standard, in diesem Kurs verwendet): Einheiten **Auslandswährung je 1 €**, z. B. 1,10 $/€ – „Welche Menge Devisen bekomme ich für einen Euro?“
- **Preisnotierung:** Kehrwert, z. B. $1/1{,}10 = 0{,}91$ €/$ – „Welchen Preis zahle ich für eine Einheit Devisen?“
- In Mengennotierung: **$W$ ↑ = Aufwertung** des Euro, **$W$ ↓ = Abwertung**.

> Klausur 2023 (R/F h): „0,6 USD/EUR in Mengennotierung entspricht 2,4 EUR/USD in Preisnotierung“ – **falsch**, korrekt $1/0{,}6 = 1{,}6667$ €/$.

### Realer Wechselkurs $W_r$
Der reale Wechselkurs ist der **Preis inländischer Güter in Einheiten ausländischer Güter**:
$$W_r = \frac{W\cdot P}{P^a}$$
**Big-Mac-Beispiel:** Inland 5 €, Ausland 6 $, $W = 1{,}10$ $/€: $W_r = 5\cdot 1{,}10/6 = 0{,}92$ – ein heimischer Big Mac kostet 0,92 ausländische Big Macs.
- **Reale Aufwertung** ($W_r$ ↑): Inländische Güter werden **relativ teurer** (Exporte schwerer absetzbar).
- **Reale Abwertung** ($W_r$ ↓): Inländische Güter werden relativ billiger.
- Kurzfristig sind Preise träge → $W$ und $W_r$ bewegen sich gleich.

### Rechenbeispiel (Ü5.2)
Ein Auto kostet 50.000 $. Bei 1,20 $/€ kostet es **41.666,67 €**, bei 1,10 $/€ **45.454,55 €**. Der Euro wertet um $(1{,}10/1{,}20 - 1) = $ **−8,33 %** ab. Bei gleichen Preisniveaus sinkt $W_r$ von 1,0 auf 0,9167 – **reale Abwertung**.`,
      keyPoints: [
        "Mengennotierung: $ je €; W ↑ = Aufwertung",
        "Preisnotierung = 1 / Mengennotierung",
        "W_r = W·P/Pᵃ; W_r ↑ = Inlandsgüter relativ teurer",
      ],
    },
    {
      slug: "guetermarkt-offen",
      title: "Gütermarkt in der offenen Volkswirtschaft",
      body: md`### Nachfrage nach inländischen Gütern
$$Z = C + I + G + X - \frac{IM}{W_r}$$
Importe werden in Einheiten heimischer Güter umgerechnet (geteilt durch $W_r$).
- **Importe** $IM = IM(Y, W_r)$ mit $(+,+)$: höheres Einkommen und reale Aufwertung erhöhen Importe.
- **Exporte** $X = X(Y^a, W_r)$ mit $(+,-)$: höhere Auslandsnachfrage erhöht, reale Aufwertung senkt Exporte.
- **Nettoexporte** $NX = X - IM/W_r$ sinken mit $Y$.

Die Nachfrage nach inländischen Gütern (**ZZ**) ist **flacher** als die inländische Nachfrage (**DD**), weil ein Teil jeder zusätzlichen Nachfrage ins Ausland abfließt.

### Multiplikator der offenen Volkswirtschaft
Mit $IM = im_1 Y$:
$$\Delta Y = \frac{1}{1 - c_1 - b_1 + im_1}\,\Delta G$$
Der Multiplikator ist **kleiner** als in der geschlossenen Volkswirtschaft (**Importleck**). Ü5.3: offen **2** statt geschlossen **5**. Luxemburg (Importquote ≈ 177 %) hätte einen sehr kleinen Multiplikator.

### Nachfrageschocks
| Schock | Y | NX |
|---|---|---|
| Inlandsnachfrage ↑ (z. B. $G$ ↑) | ↑ | ↓ (mehr Importe) |
| Auslandsnachfrage ↑ ($Y^a$ ↑) | ↑ | ↑ |

**Warum verbessert sich die Handelsbilanz bei steigender Auslandsnachfrage?** Exporte steigen um $\Delta X$; zwar steigen über den Multiplikator auch die Importe, aber nur um einen Bruchteil ($im_1 \Delta Y < \Delta X$) – insgesamt steigt $NX$.

**Große offene Volkswirtschaften:** Höhere Importe des einen sind höhere Exporte des anderen → **Rückwirkungen** → Multiplikator größer → **internationale Koordination** (G20 2008/09).

### Marshall-Lerner-Bedingung
Eine **reale Abwertung** verbessert die Nettoexporte, wenn die **Mengeneffekte** (Exporte ↑, Importmenge ↓) den **Preiseffekt** (Importe werden teurer, $1/W_r$ ↑) übersteigen. Dann: $NX$ ↑ → $Y$ ↑. Abwertung als Politik zulasten anderer Länder: **„beggar thy neighbour“**.`,
      keyPoints: [
        "Z = C + I + G + X − IM/W_r",
        "ΔY = ΔG/(1 − c₁ − b₁ + im₁): offen kleiner",
        "Inlandsnachfrage ↑ ⇒ NX ↓; Auslandsnachfrage ↑ ⇒ NX ↑",
        "Marshall-Lerner: reale Abwertung ⇒ NX ↑",
      ],
    },
    {
      slug: "zinsparitaet",
      title: "Finanzmärkte und Zinsparität",
      body: md`Anleger können im In- oder Ausland anlegen. Bei freiem Kapitalverkehr müssen beide Anlagen (in Euro gerechnet) **dieselbe erwartete Rendite** bringen – sonst Arbitrage.

**Beispiel:** 100 € im Inland zu 5 % → 105 €. Alternativ: umtauschen bei 1,10 $/€ → 110 $, zu 5 % → 115,50 $, zurücktauschen zum erwarteten Kurs $W^e_{t+1}$ → $115{,}50/W^e_{t+1}$ €.

### Zinsparitätenbedingung
$$(1 + i_t) = \frac{W_t\,(1 + i_t^a)}{W_{t+1}^e}\qquad\Longleftrightarrow\qquad W_t = \frac{1 + i_t}{1 + i_t^a}\,W_{t+1}^e$$
Näherung: $i_t \approx i_t^a - \frac{W_{t+1}^e - W_t}{W_t}$ – Inlandszins = Auslandszins minus erwartete Aufwertung des Euro.

**Folgerungen** (Mengennotierung):
- $i$ ↑ → $W$ ↑ (**Aufwertung**)
- $i^a$ ↑ → $W$ ↓ (Abwertung)
- $W^e$ ↑ → $W$ ↑ (erwartete Aufwertung wird sofort wirksam)

### Rechenbeispiel (Ü5.5)
Deutsche Staatsanleihe $i = 2\,\%$, US-Staatsanleihe $i^a = 5\,\%$, erwarteter Kurs $W^e_{t+1} = 1{,}25$ $/€.
$$W_t = \frac{1{,}02}{1{,}05}\cdot 1{,}25 = 1{,}2143\ \$/€$$
Heute 1,2143, erwartet 1,25 → eine **Aufwertung des Euro wird erwartet**. Sie gleicht den Zinsnachteil der deutschen Anleihe aus (2 % Zins + ≈ 3 % Kursgewinn ≈ 5 %).
Steigt der deutsche Zins auf $i' = 4\,\%$: $W_t = \frac{1{,}04}{1{,}05}\cdot 1{,}25 = $ **1,2381** → der Euro **wertet sofort auf**.`,
      keyPoints: [
        "W = (1+i)/(1+iᵃ)·Wᵉ",
        "i ↑ ⇒ Aufwertung; iᵃ ↑ ⇒ Abwertung",
        "Arbitrage gleicht Renditen an",
      ],
    },
    {
      slug: "mundell-fleming",
      title: "IS-LM in der offenen Volkswirtschaft (Mundell-Fleming)",
      body: md`Kleine offene Volkswirtschaft mit freiem Kapitalverkehr:
- **IS:** $Y = C(Y - T) + I(Y, i) + G + NX\!\left(Y, Y^a, \frac{1+i}{1+i^a}W^e\right)$
- **LM:** $i = i_0$ (Zinssteuerung)
- **Devisenmarkt:** Zinsparität $W = \frac{1+i}{1+i^a}W^e$

Ein **Zinsrückgang** wirkt jetzt über **zwei Kanäle**:
1. **Zinskanal:** $i$ ↓ → $I$ ↑
2. **Wechselkurskanal:** $i$ ↓ → $W$ ↓ (Abwertung) → $NX$ ↑ (Marshall-Lerner)

→ Die offene IS-Kurve ist **flacher**; Geldpolitik ist bei flexiblen Kursen **stärker** wirksam.

Grafik: links IS-LM ($i$ vs. $Y$), rechts Zinsparitätskurve ($i$ vs. $W$, steigend).

### Wirkungstabelle
| Politik | i | W | Y | NX |
|---|---|---|---|---|
| Expansive Geldpolitik, flexibel | ↓ | ↓ | ↑ | ? |
| Kontraktive Geldpolitik, flexibel | ↑ | ↑ | ↓ | ? |
| Expansive Fiskalpolitik (i konstant) | – | – | ↑ | ↓ |
| Auslandsnachfrage ↑ | – | – | ↑ | ↑ |
| Geldpolitik bei festem Wechselkurs | – | – | – | – |

$NX$ bei Geldpolitik ist **unbestimmt**: Abwertung verbessert $NX$, höheres $Y$ erhöht die Importe.

### Feste Wechselkurse
$W = \bar W = W^e$ ⇒ aus der Zinsparität folgt **$i = i^a$**. Die Zentralbank muss den Zins an das Ausland binden und gibt die **autonome Geldpolitik auf**. Versucht sie eine Zinssenkung, entsteht Abwertungsdruck; sie muss Devisenreserven verkaufen – **Geldpolitik ist wirkungslos**, es ändern sich nur die Devisenreserven. **Fiskalpolitik** ist dagegen voll wirksam.

### Expansive Geldpolitik: flexibel vs. fest (Klausur 2023, 2024; Ü5.6 kontraktiv spiegelbildlich)
- **Flexibel:** LM nach unten → $i$ ↓ → Abwertung $W$ ↓ → $I$ ↑ und $NX$ ↑ → $Y$ ↑ deutlich. Beispiele flexibler Kurse: **USA, Euroraum, Japan, UK**.
- **Fest:** Zinssenkung nicht möglich, $i = i^a$, $Y$ unverändert. Beispiele: **Dänemark** (Krone an Euro, ±2,25 %), **Hongkong**, **Bulgarien** (bis 2025).

### Währungsunion und Currency Board
- **Währungsunion** (Euro seit 1999/2002, 21 Länder, zuletzt Bulgarien 2026)
  - Vorteile: kein Wechselkursrisiko, niedrigere Transaktionskosten, Preistransparenz, glaubwürdige Geldpolitik
  - Nachteile: **ein Leitzins für alle**, kein Wechselkurs als Anpassungsventil, Anpassung muss über **Löhne und Preise** (oder Migration, Fiskaltransfers) erfolgen
  - **Optimaler Währungsraum** (Mundell): ähnliche Schocks, mobile Arbeitskräfte, flexible Löhne, Fiskaltransfers
- **Currency Board:** gesetzlich fixierter Kurs mit **100 % Devisendeckung** der Geldbasis (Hongkong seit 1983, Bulgarien 1997–2025, Argentinien 1991–2002 gescheitert)

### Wäre ein fester Kurs Euro/US-Dollar sinnvoll? (Folie/Übung 5)
Eher nein: Euroraum und USA sind große, relativ geschlossene Volkswirtschaften mit unterschiedlichen Konjunkturzyklen; beide würden autonome Geldpolitik als wichtigstes Stabilisierungsinstrument verlieren.`,
      keyPoints: [
        "Zwei Kanäle: Zins und Wechselkurs",
        "Flexibel: Geldpolitik stark wirksam",
        "Fest: i = iᵃ, Geldpolitik wirkungslos, Fiskalpolitik wirksam",
        "Währungsunion: kein Wechselkursventil",
      ],
    },
  ],
  summary: [
    "Leistungsbilanz = Handels- + Dienstleistungsbilanz + Primär- + Sekundäreinkommen; ein Überschuss ist ein Nettokapitalexport.",
    "Mengennotierung: W ↑ = Aufwertung; Preisnotierung ist der Kehrwert.",
    "Realer Wechselkurs W_r = W·P/Pᵃ; reale Aufwertung = inländische Güter relativ teurer.",
    "Mit Importen ist der Multiplikator kleiner; Inlandsnachfrage ↑ verschlechtert, Auslandsnachfrage ↑ verbessert NX.",
    "Marshall-Lerner: Eine reale Abwertung erhöht NX, wenn die Mengeneffekte überwiegen.",
    "Zinsparität W = (1+i)/(1+iᵃ)·Wᵉ: i ↑ wertet auf.",
    "Mundell-Fleming: Geldpolitik wirkt bei flexiblen Kursen zusätzlich über den Wechselkurs.",
    "Feste Kurse: i = iᵃ, Verzicht auf autonome Geldpolitik.",
    "Währungsunion: Vorteile im Handel, aber ein Leitzins für alle und kein Wechselkursventil.",
  ],
  exam: {
    share: 0.16,
    avgPoints: 14.6,
    note: "Expansive Geldpolitik bei flexiblem vs. festem Wechselkurs mit Grafik (2023: 15 P., 2024: 20 P.); offene IS-LM-Rechnung mit NX (2022); R/F zu realer Aufwertung, Multiplikator in offener VW, Preis-/Mengennotierung.",
  },
};
