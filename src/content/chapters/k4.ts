import type { ChapterContent } from "../types";

const md = String.raw;

export const langeFrist: ChapterContent = {
  slug: "lange-frist",
  number: 4,
  title: "Lange Frist",
  subtitle: "Wirtschaftswachstum, Solow-Modell und Kaufkraftparität",
  source: "Kapitel 4 (Lange Frist), Folien 1–24; Blanchard/Illing Kap. 10–13; Übungsblatt 4",
  intro: md`In der **langen Frist** (Jahrzehnte) dominiert das **Wirtschaftswachstum** alle Konjunkturschwankungen. Wir lernen, wie man Lebensstandards zwischen Ländern vergleicht (**Kaufkraftparität**), warum manche Länder aufholen (**Konvergenz**) und welche Rolle **Kapital, Arbeit und technischer Fortschritt** spielen (**Solow-Modell, Cobb-Douglas, Wachstumszerlegung**). Seit 2024 in jeder Klausur geprüft (2024: Cobb-Douglas 15 P., 2025: KKP + Wachstumstabelle 20 P.).`,
  objectives: [
    "BIP pro Kopf zwischen Ländern mit Marktkursen und Kaufkraftparitäten vergleichen und den KKP-Kurs berechnen",
    "Logarithmische Skalen lesen und die 70er-Regel anwenden",
    "Konvergenz erklären und Länderbeispiele interpretieren",
    "Die aggregierte Produktionsfunktion mit konstanten Skalenerträgen und abnehmenden Grenzerträgen beschreiben",
    "Mit der Cobb-Douglas-Funktion Y, y und die nötigen Anpassungen von K oder A berechnen",
    "Wachstum in Beiträge von Kapital, Arbeit und TFP zerlegen (Solow-Residuum)",
    "Erklären, warum die Sparquote das Niveau, technischer Fortschritt aber die Wachstumsrate bestimmt",
    "Ansätze der neuen Wachstumstheorie und wachstumspolitische Maßnahmen nennen",
  ],
  sections: [
    {
      slug: "fakten-wachstum",
      title: "Fakten zum Wachstum und logarithmische Skala",
      body: md`**Langfristig dominiert Wachstum:** Das reale BIP pro Kopf in Deutschland hat sich seit 1900 etwa **verneunfacht** – trotz Weltkriegen, Hyperinflation 1923, Großer Depression, Wirtschaftswunder, Ölkrisen, Wiedervereinigung, Finanzkrise und COVID.

### Logarithmische Skala
Auf einer log-Skala entspricht ein **gleicher relativer Anstieg** einem **gleichen Abstand**. Eine konstante Wachstumsrate erscheint als **Gerade**.
- Beispiel: Startwert 2, Wachstum 3 % p. a.: nach 20 Jahren $2\cdot 1{,}03^{20} = 3{,}61$, nach 100 Jahren $2\cdot 1{,}03^{100} = 38{,}44$. Auf linearer Skala sieht das explosiv aus, auf log-Skala ist es eine Gerade.

### 70er-Regel
$$T_{\text{Verdopplung}} \approx \frac{70}{g\,[\%]}$$
- Deutschland mit 1,5 %: ≈ **47 Jahre**; China mit 5,5 %: ≈ **13 Jahre**; 2 %: 35 Jahre.

### Wachstum ist ein junges Phänomen
- **Malthusianisches Zeitalter** (bis ca. 1500): technischer Fortschritt erhöhte nur die Bevölkerung, nicht den Lebensstandard (Malthusianische Falle).
- 1500–1700: ca. 0,1 % p. a.; USA 1820–1900: 1,4 % p. a.; erst mit der Industrialisierung dauerhaftes Pro-Kopf-Wachstum.

### Ist Wachstum auch in Zukunft möglich und wünschenswert?
Herausforderungen: **Klimawandel**, Ressourcenknappheit, **Ungleichheit**, Demografie. Kritische Literatur: Raworth (Doughnut Economics), MacKinnon, Piketty, Mazzucato, Stiglitz/Sen/Fitoussi (Messung von Wohlstand jenseits des BIP), **Degrowth**-Debatte.`,
      keyPoints: [
        "Log-Skala: konstante Wachstumsrate = Gerade",
        "70er-Regel: Verdopplungszeit ≈ 70/g",
        "Dauerhaftes Wachstum erst seit der Industrialisierung",
      ],
    },
    {
      slug: "kaufkraftparitaet",
      title: "Lebensstandards vergleichen: Kaufkraftparität",
      body: md`Um BIP pro Kopf zwischen Ländern zu vergleichen, muss man in **eine Währung** umrechnen. Zwei Methoden:
1. **Marktwechselkurs** – schwankt stark und spiegelt das Preisniveau nicht wider.
2. **Kaufkraftparität (KKP / PPP)** – bewertet die Güter aller Länder mit **denselben Preisen** („internationaler Dollar“). Für **Wohlstandsvergleiche immer KKP verwenden**, weil nicht handelbare Güter (Haarschnitt, Miete) in ärmeren Ländern deutlich billiger sind.

### Zahlen 2026 (BIP pro Kopf, Tsd. US-$)
| Land | Marktkurs | KKP |
|---|---|---|
| USA | 95,2 | 95,2 |
| Deutschland | 65,7 | 78,7 |
| Indien | 2,7 | 13,0 |
Verhältnis USA : Indien: **35 : 1** (Markt) vs. **7 : 1** (KKP).

### KKP-Kurs berechnen (Klausur 2025, Ü4.1)
| Land | Bekleidung Preis | Menge | Freizeit Preis | Menge |
|---|---|---|---|---|
| Spanien (€) | 40 € | 100 | 20 € | 200 |
| Polen (Zł) | 100 Zł | 80 | 50 Zł | 100 |

1. **BIP pro Kopf in Landeswährung:** Spanien $40\cdot 100 + 20\cdot 200 = $ **8.000 €**; Polen $100\cdot 80 + 50\cdot 100 = $ **13.000 Zł**
2. **Marktkurs-Methode** (5 Zł/€): $13.000/5 = 2.600$ € → $2.600/8.000 = $ **32,5 %**
3. **KKP-Methode:** polnische Mengen zu spanischen Preisen: $40\cdot 80 + 20\cdot 100 = 5.200$ € → $5.200/8.000 = $ **65 %**
$$\text{KKP-Kurs} = \frac{\text{BIP}_{\text{Polen in Zł}}}{\text{BIP}_{\text{Polen zu spanischen Preisen}}} = \frac{13.000}{5.200} = 2{,}5\ \text{Zł/€}$$
4. **Bewertung:** Der Marktkurs spiegelt Kapitalströme, Spekulation und handelbare Güter wider, nicht das Preisniveau nicht handelbarer Güter. In Polen sind die Preise niedriger (2,5 statt 5 Zł je €), deshalb unterschätzt die Marktkurs-Methode den polnischen Wohlstand um die Hälfte. Für Wohlstandsvergleiche ist der **KKP-Kurs** aussagekräftiger.`,
      keyPoints: [
        "Wohlstandsvergleiche immer mit KKP",
        "KKP: gleiche Preise für alle Länder (internationaler Dollar)",
        "In ärmeren Ländern ist das Preisniveau niedriger ⇒ KKP-BIP > Markt-BIP",
      ],
    },
    {
      slug: "konvergenz",
      title: "Konvergenz – warum holen manche Länder auf?",
      body: md`**Konvergenz:** Länder mit niedrigem Ausgangs-BIP pro Kopf wachsen schneller und holen auf.
- OECD-Länder seit 1950: deutliches **Aufholen** bis etwa 1980 (Deutschland, Japan nach dem Krieg), danach abgeflacht.
- **Asien** (Südkorea, Taiwan, später **China** seit den 2000ern) holt auf; viele **afrikanische Länder nicht**.
- Konvergenz ist also **bedingt**: Sie setzt funktionierende Institutionen, Sparen/Investieren, Bildung und Zugang zu Technologie voraus.

### Warum holen ärmere Länder auf? (Klausur 2025 A4.2)
- **Abnehmende Grenzerträge des Kapitals:** Bei niedriger Kapitalintensität bringt zusätzliches Kapital viel Output.
- **Technologieimitation:** Übernahme vorhandener Technik ist billiger als Erfindung.
- Hohe **Investitionsquoten** (China), Öffnung für **Handel**.

### Warum holen manche nicht auf?
Schwache **Institutionen** (fehlende Eigentumsrechte, Enteignungsrisiko, Korruption), Kriege, geringe Bildung, schlechte Infrastruktur.`,
      keyPoints: [
        "Konvergenz: Arme wachsen schneller (bedingt)",
        "Gründe: abnehmende Grenzerträge, Imitation",
        "Bremsen: schwache Institutionen, wenig Humankapital",
      ],
    },
    {
      slug: "solow-cobb-douglas",
      title: "Determinanten des Wachstums: Produktionsfunktion und Cobb-Douglas",
      body: md`**Was bestimmt das BIP pro Kopf?**
- **Arbeitsproduktivität**: Sachkapital, Humankapital, Wissen/technischer Fortschritt
- **Arbeitsvolumen**: Erwerbstätige, Arbeitszeit
- **Institutionelle Rahmenbedingungen**

### Aggregierte Produktionsfunktion (Solow 1956)
$$Y = F(K, N)$$
1. **Konstante Skalenerträge:** $xY = F(xK, xN)$ – doppelte Faktoren, doppelte Produktion.
2. **Abnehmende Grenzerträge:** Erhöht man nur einen Faktor, steigt die Produktion immer weniger stark.

Mit $x = 1/N$ folgt die Pro-Kopf-Form:
$$\frac{Y}{N} = F\!\left(1, \frac{K}{N}\right)\qquad y = f(k)$$
Die Produktion pro Kopf hängt nur von der **Kapitalintensität** $K/N$ ab. Empirisch: positiver (nicht perfekter) Zusammenhang zwischen **Investitionsquote** und BIP pro Kopf.

### Cobb-Douglas-Produktionsfunktion
$$Y = A\,K^{\alpha}N^{1-\alpha}\qquad y = \frac{Y}{N} = A\left(\frac{K}{N}\right)^{\alpha}$$
- $A$: **totale Faktorproduktivität (TFP)** – technischer Fortschritt, Effizienz
- $\alpha$: Produktionselastizität des Kapitals (Kapitaleinkommensquote, typisch ≈ 0,3); $1-\alpha$: Elastizität der Arbeit
- **Technischer Fortschritt** ($A$ ↑) verschiebt die Produktionsfunktion **nach oben**.

### Klausur 2024 A3 (A = 3, K = 200, N = 50, α = 0,5)
- $Y = 3\cdot 200^{0{,}5}\cdot 50^{0{,}5} = 3\cdot\sqrt{10.000} = $ **300**; $y = 300/50 = $ **6**
- Geburtenrückgang $N = 40$: $Y = 3\sqrt{8.000} = $ **268,33**; $y = $ **6,71** (Pro-Kopf steigt wegen höherer Kapitalintensität!)
- Damit $Y = 300$ bleibt: $K$: $300 = 3\sqrt{40K}$ ⇒ $K = 250$; oder $A$: $A = 300/\sqrt{8.000} = $ **3,354**

### Ü4.2 (K = 100, N = 25, A = 10, α = 0,5)
$y = 10\cdot 2 = 20$, $Y = 500$; $N = 30$: $y = 18{,}26$, $Y = 547{,}72$; Ausgleich: $K = 120$ oder $A = 10{,}954$; $K = 200$: $y = 28{,}28$ (+41,4 % – abnehmender Grenzertrag: Kapital verdoppelt, $y$ nur ×√2).`,
      keyPoints: [
        "Y = A K^α N^(1−α), y = A (K/N)^α",
        "Konstante Skalenerträge, abnehmende Grenzerträge",
        "A = TFP, verschiebt Produktionsfunktion nach oben",
      ],
    },
    {
      slug: "wachstumszerlegung",
      title: "Wachstumszerlegung, Sparquote und technischer Fortschritt",
      body: md`### Wachstumszerlegung (Growth Accounting)
Aus der Cobb-Douglas-Funktion folgt in Wachstumsraten:
$$g_Y \approx \alpha\,g_K + (1-\alpha)\,g_N + g_A$$
Die **TFP-Wachstumsrate** $g_A$ ist nicht direkt messbar – sie ist der Rest, der nicht durch Kapital und Arbeit erklärt wird: das **Solow-Residuum**.
- **Solow 1957 (USA):** nur ≈ 1/8 des Wachstums durch Kapital, ≈ 7/8 durch technischen Fortschritt.
- **Sachverständigenrat (Deutschland):** Kapitalstock +0,9 % p. a., Arbeitsvolumen −0,45 % p. a., TFP +0,3 % p. a. Mit $\alpha = 1/3$: $\tfrac13\cdot 0{,}9 + \tfrac23\cdot(-0{,}45) + 0{,}3 = 0{,}3 - 0{,}3 + 0{,}3 = $ **0,3 % Potenzialwachstum** – die **Demografie bremst**.
- Ü4.3: genau diese Rechnung. Wenn $g_Y = 2{,}5\,\%$ bei $g_K = g_N = 0$: TFP-Wachstum 2,5 %.

### Sparquote: Niveau, nicht Rate
- Höhere Sparquote → mehr Investitionen → höherer Kapitalstock → **höheres Niveau** des BIP pro Kopf.
- Wegen **abnehmender Grenzerträge** führt Kapitalakkumulation allein **nicht zu dauerhaftem Wachstum**: Irgendwann reichen die Investitionen nur noch, die Abschreibungen zu ersetzen (Steady State).
- **Dauerhaftes Wachstum des BIP pro Kopf entsteht nur durch technischen Fortschritt.**

### Neue (endogene) Wachstumstheorie
Technischer Fortschritt wird im Modell erklärt:
- **Humankapital** (Bildung, Ausbildung)
- **Wissen / Forschung & Entwicklung** – positive externe Effekte, Grenzertrag sinkt nicht (Ideen sind nicht-rival)
- **Institutionen** – Eigentumsrechte, Schutz vor Enteignung (stark positiv mit BIP pro Kopf korreliert), Rechtsstaat
- **Freihandel**, funktionierende **Finanzmärkte**

### Was kann der Staat tun? (Klausur 2024 A3)
- Gegen Geburtenrückgang/Fachkräftemangel: **Zuwanderung**, höhere **Erwerbsbeteiligung** (Kinderbetreuung, Frauen, Ältere), längere Lebensarbeitszeit
- **Investitionen** fördern (Infrastruktur, Digitalisierung, steuerliche Anreize) → $K$ ↑
- **Bildung, Forschung, Innovation** → $A$ ↑; Bürokratieabbau, Wettbewerb`,
      keyPoints: [
        "g_Y ≈ α g_K + (1−α) g_N + g_A",
        "TFP = Solow-Residuum",
        "Sparquote → Niveau; technischer Fortschritt → dauerhafte Rate",
        "Neue Wachstumstheorie: Humankapital, Wissen, Institutionen",
      ],
    },
  ],
  summary: [
    "Langfristig dominiert Wachstum; auf der log-Skala ist konstantes Wachstum eine Gerade.",
    "Verdopplungszeit ≈ 70/g.",
    "Wohlstand international immer zu Kaufkraftparitäten vergleichen.",
    "Konvergenz ist bedingt: Asien holt auf, viele afrikanische Länder nicht.",
    "Produktionsfunktion: konstante Skalenerträge, abnehmende Grenzerträge; y hängt von K/N ab.",
    "Cobb-Douglas Y = A K^α N^(1−α); A ist die TFP.",
    "Wachstumszerlegung g_Y ≈ α g_K + (1−α) g_N + g_A; TFP als Solow-Residuum.",
    "Sparquote bestimmt das Niveau, technischer Fortschritt die dauerhafte Wachstumsrate.",
    "Neue Wachstumstheorie: Humankapital, Wissen mit externen Effekten, Institutionen.",
  ],
  exam: {
    share: 0.11,
    avgPoints: 9.5,
    note: "Erst seit 2024 geprüft: Cobb-Douglas inkl. Geburtenrückgang und Politikmaßnahmen (2024, 15 P.), KKP Spanien/Polen und Wachstumstabelle/Konvergenz (2025, 20 P.). Übungsblatt 4 ist der beste Prädiktor.",
  },
};
