// Lernmodul „Die Phillipskurve vollständig erklärt“
// Quellen: Kapitel 3 (Folien 18–35, 41–61), Übungsblatt 3 (Ü3.3–Ü3.6), Formelsammlung,
// Altklausuren 2023/2025; ergänzend studyflix.de/wirtschaft/phillipskurve-844 (Herleitung, Grundbeispiel).
// Abschnitte, die über die Vorlesung hinausgehen, sind als „Vertiefung“ gekennzeichnet.

const md = String.raw;

export interface ModuleSection {
  slug: string;
  title: string;
  body: string;
  /** optionales interaktives Element auf der Seite */
  widget?: "pc-original" | "pc-expectations" | "pc-simulation" | "pc-longrun" | "pc-output";
}

export interface WorkedExercise {
  id: string;
  title: string;
  level: "Grundlagen" | "Klausurniveau" | "Vertiefung";
  task: string;
  steps: string[];
  result: string;
}

export const phillipsModule: { intro: string; sections: ModuleSection[]; exercises: WorkedExercise[]; checklist: string[] } = {
  intro: md`Die Phillipskurve ist das **Bindeglied zwischen Arbeitsmarkt und Inflation** – und damit das Herzstück der mittleren Frist. Sie erklärt, warum ein Boom die Inflation antreibt, warum die 1970er Jahre in der Stagflation endeten und warum Zentralbanken so viel Wert auf **verankerte Inflationserwartungen** legen. In der Klausur kommt sie fast immer vor: als Rechenaufgabe (u_n, Inflationspfade, NAIRU), als R/F-Aussage oder – mit 15–20 Punkten – im **IS-LM-PC-Modell**.`,
  sections: [
    {
      slug: "geschichte",
      title: "1. Die Entdeckung: von Phillips (1958) bis Helmut Schmidt (1972)",
      body: md`- **A. W. Phillips (1958)** untersuchte britische Daten von 1861–1957 und fand einen **negativen Zusammenhang zwischen dem Wachstum der Nominallöhne und der Arbeitslosenquote**: Bei niedriger Arbeitslosigkeit stiegen die Löhne schnell, bei hoher langsam.
- **Samuelson und Solow (1960)** übertrugen das auf die USA und ersetzten das Lohnwachstum durch die **Preisinflation** – die Phillipskurve, wie wir sie heute kennen: **mehr Inflation ↔ weniger Arbeitslosigkeit**.
- In den 1960ern galt die Kurve als **Menü der Wirtschaftspolitik**: Man könne sich eine Kombination aus Inflation und Arbeitslosigkeit aussuchen. Deutschland 1959–1970 passt hervorragend.
- Helmut Schmidt (1972): *„Lieber 5 % Inflation als 5 % Arbeitslosigkeit.“* – Die Erfahrung der 1970er zeigte: Am Ende gab es beides.

> **Merke:** Die ursprüngliche Phillipskurve ist eine **empirische Beobachtung**. Erst das Modell aus Lohn- und Preissetzung erklärt, *wann* sie gilt – nämlich bei stabilen (verankerten) Inflationserwartungen.`,
      widget: "pc-original",
    },
    {
      slug: "herleitung",
      title: "2. Herleitung Schritt für Schritt",
      body: md`**Schritt 1 – Lohnsetzung (WS):** Arbeitnehmer verhandeln Nominallöhne auf Basis des erwarteten Preisniveaus:
$$W_t = P_t^e\,(1 - \alpha u_t + z)$$

**Schritt 2 – Preissetzung (PS):** Unternehmen schlagen auf die Lohnkosten einen Gewinnaufschlag auf:
$$P_t = (1 + \mu)\,W_t$$

**Schritt 3 – Einsetzen:**
$$P_t = P_t^e\,(1 + \mu)(1 - \alpha u_t + z)$$
Das Preisniveau steigt mit dem erwarteten Preisniveau, mit μ und z – und sinkt mit der Arbeitslosigkeit.

**Schritt 4 – Übergang zu Raten:** Teilt man durch $P_{t-1}$ und nutzt die Näherungen $(1 + \pi) \approx P_t/P_{t-1}$ und $\ln(1 + x) \approx x$ für kleine Werte, erhält man:
$$\boxed{\;\pi_t = \pi_t^e + (\mu + z) - \alpha u_t\;}$$

**Kausalkette (unbedingt verbal können!):**
$u$ ↓ → Verhandlungsmacht der Arbeitnehmer ↑ → Nominallöhne ↑ → Lohnstückkosten ↑ → Preise ↑ → $\pi$ ↑ (bei gegebenem $\pi^e$).`,
    },
    {
      slug: "variablen",
      title: "3. Jede Variable erklärt",
      body: md`| Symbol | Bedeutung | Wirkung auf π | Beispiel / Klausurbezug |
|---|---|---|---|
| $\pi_t$ | tatsächliche Inflationsrate in Periode t | – | Euroraum Okt. 2026: 4,0 % |
| $\pi_t^e$ | erwartete Inflation der Lohn- und Preissetzer | **eins zu eins** ↑ | Verankert: 2 %; adaptiv: Vorjahresinflation |
| $\mu$ | Gewinnaufschlag (Marktmacht, auch Energie-/Rohstoffkosten) | ↑ | Ölpreisschock wirkt wie μ ↑ |
| $z$ | institutionelle Faktoren (Arbeitslosengeld, Kündigungsschutz, Mindestlohn) | ↑ | Ü3.2: z ↓ senkt u_n |
| $\alpha$ | Stärke der Lohnreaktion auf Arbeitslosigkeit (Steigung) | – | Ü3.5: α = 0,4 |
| $u_t$ | tatsächliche Arbeitslosenquote | ↓ | Boom: u niedrig |
| $u_n$ | natürliche Arbeitslosenquote $(\mu + z)/\alpha$ | – | Ü3.5: 5 % |
| $\theta$ | Gewicht der Vorjahresinflation in den Erwartungen | bestimmt Form der Kurve | 0 = verankert, 1 = adaptiv |
| $\pi^*$ | Inflationsziel der Zentralbank | über πᵉ | EZB: 2 % |

**Verschiebungen der Kurve (im π-u-Diagramm):**
- $\pi^e$ ↑ → Kurve **parallel nach oben**
- $\mu$ ↑ oder $z$ ↑ → Kurve **nach oben/rechts**, $u_n$ ↑
- Bewegung **entlang** der Kurve: Veränderung von $u$ (z. B. durch Nachfrageschocks)`,
      widget: "pc-expectations",
    },
    {
      slug: "erwartungen",
      title: "4. Die Rolle der Inflationserwartungen",
      body: md`Die Erwartungen werden modelliert als gewichteter Durchschnitt aus Zielwert und Vorjahresinflation:
$$\pi_t^e = (1 - \theta)\,\pi^* + \theta\,\pi_{t-1}$$

| | θ = 0: **fest verankert** | θ = 1: **adaptiv** |
|---|---|---|
| Erwartung | $\pi^e = \pi^*$ | $\pi^e_t = \pi_{t-1}$ |
| Phillipskurve | $\pi_t = \pi^* + (\mu + z) - \alpha u_t$ | $\pi_t - \pi_{t-1} = (\mu + z) - \alpha u_t$ |
| Name | **ursprüngliche** Phillipskurve | **modifizierte / akzelerierende** PC |
| Zusammenhang | **Niveau** von π ↔ u | **Veränderung** von π ↔ u |
| Boom (u < u_n) | Inflation dauerhaft erhöht, aber stabil | Inflation steigt **jedes Jahr weiter** |
| Zeit | DE 1959–1970, Euroraum 1999–2019 | 1970–1995 |

**Warum änderte sich θ in den 1970ern?** Nach Jahren positiver und steigender Inflation bezogen Lohn- und Preissetzer die Vorjahresinflation in ihre Erwartungen ein (**Zweitrundeneffekte**, Lohn-Preis-Spirale). Zusätzlich verschoben die **Ölpreisschocks** (μ ↑) die Kurve.

**Warum wieder verankert seit den 1990ern?** Unabhängige Zentralbanken mit glaubwürdigem **Inflationsziel** (2 %) – die Menschen vertrauen darauf, dass Abweichungen vorübergehend sind.

> **Achtung (FQ40):** Bei starker und anhaltender Zielverfehlung (2021–2023) können sich die Erwartungen wieder lösen. Deshalb erhöhte die EZB 2022/23 und 2026 die Zinsen.`,
      widget: "pc-simulation",
    },
    {
      slug: "natuerliche-quote",
      title: "5. Natürliche Arbeitslosenquote und NAIRU",
      body: md`Die **natürliche Arbeitslosenquote** ist die Quote, bei der die Erwartungen erfüllt werden ($\pi = \pi^e$):
$$0 = (\mu + z) - \alpha u_n \quad\Rightarrow\quad u_n = \frac{\mu + z}{\alpha}$$
Eingesetzt ergibt sich die wichtigste Form für die Klausur:
$$\pi_t - \pi_t^e = -\alpha\,(u_t - u_n)$$
- $u < u_n$ → $\pi > \pi^e$ (Inflation über Erwartung)
- $u > u_n$ → $\pi < \pi^e$
- $u = u_n$ → $\pi = \pi^e$

**NAIRU** (*Non-Accelerating Inflation Rate of Unemployment*): Bei adaptiven Erwartungen ist $u_n$ die Quote, bei der die Inflation **konstant** bleibt ($\pi_t - \pi_{t-1} = 0$). Schätzung aus einer Regressionsgerade $\Delta\pi = a - b\,u$:
$$u_n = \frac{a}{b}$$
- Deutschland 1970–1995: $1{,}05/0{,}24 \approx 4{,}4\,\%$; USA: $5{,}5/0{,}83 \approx 6{,}6\,\%$
- Grafisch: Schnittpunkt der Regressionsgerade mit der **u-Achse**
- Grenzen: nur grobe Schätzung (geringes Bestimmtheitsmaß), $u_n$ verändert sich über die Zeit (z, μ)
- EU-Kommission: **NAWRU** Deutschland ≈ 3,4 %

**Studyflix-Grundbeispiel:** $\mu + z = 0{,}1$, $\alpha = 2$ → $u_n = 5\,\%$.`,
    },
    {
      slug: "kurz-und-lang",
      title: "6. Kurzfristige und langfristige Phillipskurve (Vertiefung: Friedman/Phelps)",
      body: md`*Dieser Abschnitt geht über die Folien hinaus und verbindet die Phillipskurve mit der Neutralität des Geldes aus Kapitel 3 – er hilft, R/F-Aussagen sicher zu beantworten.*

**Milton Friedman und Edmund Phelps (1967/68)** sagten das Scheitern der Phillipskurve voraus – noch bevor es eintrat:
- Eine **kurzfristige Phillipskurve** gilt für **gegebene** Erwartungen. Entlang dieser Kurve kann Politik u senken, wenn sie die Menschen mit höherer Inflation „überrascht“ ($\pi > \pi^e$).
- Passen sich die Erwartungen an ($\pi^e$ ↑), verschiebt sich die kurzfristige Kurve nach oben. Die Arbeitslosigkeit kehrt zu $u_n$ zurück – aber bei höherer Inflation.
- Die **langfristige Phillipskurve** ist daher **senkrecht** bei $u_n$: Langfristig gibt es **keinen Trade-off** zwischen Inflation und Arbeitslosigkeit.

| | kurzfristig | langfristig (π = πᵉ) |
|---|---|---|
| Form | fallend | senkrecht bei $u_n$ |
| Politik kann u senken? | ja, vorübergehend | nein |
| Entspricht im Kurs | PC bei gegebenem πᵉ | Neutralität des Geldes, $Y = Y_n$ |

**Verbindung zur Vorlesung:** Das IS-LM-PC-Modell zeigt dasselbe: Mittelfristig gilt $Y = Y_n$ und $u = u_n$ unabhängig von der Geldpolitik. Expansive Politik erhöht Y nur vorübergehend – dauerhaft senken nur **Strukturreformen** (z ↓, μ ↓) die Arbeitslosigkeit.`,
      widget: "pc-longrun",
    },
    {
      slug: "pc-kurve",
      title: "7. Von der Phillipskurve zur PC-Kurve im IS-LM-PC-Modell",
      body: md`Für das IS-LM-PC-Modell wird die Phillipskurve in der **Produktion** ausgedrückt. Mit $Y = N = L(1 - u)$ und $Y_n = L(1 - u_n)$:
$$Y - Y_n = -L\,(u - u_n) \quad\Rightarrow\quad u - u_n = -\frac{Y - Y_n}{L}$$
Eingesetzt:
$$\boxed{\;\pi_t - \pi_t^e = \frac{\alpha}{L}\,(Y_t - Y_n)\;}$$
- Im Diagramm (Y auf der x-Achse, $\pi - \pi^e$ auf der y-Achse) ist die PC-Kurve **steigend** und schneidet die Nulllinie bei $Y_n$.
- **Positive Produktionslücke** ($Y > Y_n$) → $\pi > \pi^e$ (R/F 2023: richtig).
- Das obere Diagramm (IS-LM) liefert Y, das untere (PC) die Inflation – beide teilen sich die Y-Achse.

**Ölpreisschock:** $Y_n$ sinkt → die PC-Kurve verschiebt sich nach **links**. Bei unverändertem Y liegt die Wirtschaft nun über dem Potenzial → Inflation steigt → **Stagflation** auf dem Weg zum neuen Gleichgewicht.`,
      widget: "pc-output",
    },
    {
      slug: "empirie",
      title: "8. Empirie und aktuelle Bezüge",
      body: md`- **Deutschland 1959–1970:** klare negative Beziehung zwischen π und u – ursprüngliche Phillipskurve.
- **Nach 1970:** Punktewolke ohne Muster – Ölpreisschocks und adaptive Erwartungen.
- **Deutschland/USA 1970–1995:** negative Beziehung zwischen **Δπ** und u – modifizierte Phillipskurve.
- **Euroraum/USA 1999–2019:** wieder negative Beziehung zwischen π und u – Erwartungen verankert.
- **2021–2023:** Energie- und Angebotsschocks, Inflation bis über 10 % (Euroraum Okt. 2022), Gefahr der Entankerung; Zinswende der EZB.
- **2026:** Erneuter Energiepreisschock (Energie +20,8 %), Gesamtinflation 4,0 %, Kerninflation 2,5 %; EZB-Einlagesatz 2,50 % (unter dem Taylor-Zins von 5,5 % bzw. 3,25 %), zwei Zinserhöhungen gegen Zweitrundeneffekte.
- **FAZ/Schnabel (2022):** Die Zentralbank muss handeln, bevor sich hohe Inflation in den Erwartungen festsetzt.
- **FAZ/Braunberger (2022):** Bundesbank nach 1973: konsequente Bekämpfung → Inflation unter 7 %, kurze Rezession; Länder mit lockerer Politik: 16–23 %.`,
    },
    {
      slug: "fehler",
      title: "9. Typische Fehler – und wie man sie vermeidet",
      body: md`1. **Vorzeichen vertauscht:** $\pi - \pi^e = -\alpha(u - u_n)$ – Arbeitslosigkeit **unter** der natürlichen Quote erhöht die Inflation.
2. **Ursprüngliche und modifizierte Kurve verwechselt:** ursprünglich = Niveau (θ = 0), modifiziert = Veränderung (θ = 1).
3. **„Adaptiv erleichtert die Stabilisierung“** – falsch (R/F 2025 i): Verankerte Erwartungen machen Inflationsbekämpfung billiger.
4. **u_n falsch berechnet:** $(\mu + z)/\alpha$ – in Dezimal- oder Prozentwerten konsistent rechnen (0,02/0,4 = 0,05 = 5 %).
5. **Bei adaptiven Erwartungen die Inflation wieder auf π* fallen lassen**, obwohl u = u_n: Sie bleibt auf dem erreichten Niveau (Ü3.5: 3,2 %).
6. **PC-Kurve fallend gezeichnet:** Im Y-Diagramm steigt sie.
7. **Verschiebung vs. Bewegung:** Nachfrageschocks bewegen entlang, μ/z/πᵉ verschieben.`,
    },
    {
      slug: "klausur",
      title: "10. Klausurstrategie",
      body: md`**Rechenaufgaben (Typ Ü3.5):**
1. $u_n = (\mu + z)/\alpha$ berechnen.
2. Verankert: $\pi_t = \pi^* + (\mu + z) - \alpha u_t$ für jedes Jahr – Werte bleiben gleich, solange u gleich bleibt.
3. Adaptiv: $\pi_t = \pi_{t-1} + (\mu + z) - \alpha u_t$ – jedes Jahr die Differenz addieren.
4. Interpretieren: stabil erhöht vs. beschleunigend.

**Grafik-und-Verbal-Aufgaben (IS-LM-PC, 2023/2025):**
1. Schock zuordnen (G ↑ → IS rechts).
2. Kurze Frist: Y > Y_n → PC: π > πᵉ.
3. Erwartungen: verankert → π bleibt erhöht; adaptiv → r = i − πᵉ sinkt → Y ↑ → π beschleunigt.
4. Mittlere Frist: Zentralbank setzt r = r_n' (verankert) bzw. vorübergehend r > r_n' mit Rezession (adaptiv).
5. Pfeiltabelle (Y, u, π, r, i) ausfüllen.

**R/F-Aussagen sicher erkennen:** Outputlücke positiv → π > πᵉ (R); ursprüngliche PC = negative Beziehung u–π (R); Strukturreformen beeinflussen u_n (R, Aussage „nicht“ → F); adaptiv erleichtert Stabilisierung (F); Geld mittelfristig neutral, kurzfristig wirksam (R).`,
    },
  ],
  exercises: [
    {
      id: "pc-ex1",
      title: "Natürliche Arbeitslosenquote (Studyflix-Beispiel)",
      level: "Grundlagen",
      task: md`$\mu + z = 0{,}1$, $\alpha = 2$. Wie hoch ist $u_n$? Wie hoch ist $\pi - \pi^e$ bei $u = 3\,\%$?`,
      steps: [md`$u_n = 0{,}1/2 = 0{,}05$`, md`$\pi - \pi^e = -2\,(0{,}03 - 0{,}05) = +0{,}04$`],
      result: md`$u_n = 5\,\%$; die Inflation liegt 4 Prozentpunkte über der erwarteten.`,
    },
    {
      id: "pc-ex2",
      title: "Ü3.5: Inflationspfade mit verankerten und adaptiven Erwartungen",
      level: "Klausurniveau",
      task: md`$\mu = 0{,}015$, $z = 0{,}005$, $\alpha = 0{,}4$, $\pi^* = 2\,\%$, $\pi_0 = 2\,\%$. In $t = 1, 2, 3$ beträgt $u = 4\,\%$, ab $t = 4$ wieder $5\,\%$. Berechnen Sie $u_n$ und die Inflationspfade.`,
      steps: [
        md`$u_n = (0{,}015 + 0{,}005)/0{,}4 = 0{,}05 = 5\,\%$`,
        md`Verankert: $\pi_t = 2 + 2 - 0{,}4\cdot 4 = 2{,}4\,\%$ in t = 1–3; t = 4: $2 + 2 - 2 = 2{,}0\,\%$`,
        md`Adaptiv: $\pi_1 = 2 + 0{,}4 = 2{,}4$; $\pi_2 = 2{,}8$; $\pi_3 = 3{,}2$; $\pi_4 = 3{,}2 + 2 - 2 = 3{,}2\,\%$`,
        md`Mit $\mu' = 0{,}019$: $u_n = 0{,}024/0{,}4 = 6\,\%$`,
      ],
      result: md`Verankert: 2,4 / 2,4 / 2,4 / 2,0 %. Adaptiv: 2,4 / 2,8 / 3,2 / 3,2 % – die Inflation bleibt auf dem höheren Niveau, auch wenn u wieder = u_n ist.`,
    },
    {
      id: "pc-ex3",
      title: "NAIRU aus einer Regressionsgerade",
      level: "Klausurniveau",
      task: md`Geschätzt wurde $\pi_t - \pi_{t-1} = 3{,}0\,\% - 0{,}6\,u_t$. Bestimmen Sie die NAIRU und interpretieren Sie die Steigung.`,
      steps: [md`$\Delta\pi = 0 \Rightarrow u_n = 3{,}0/0{,}6 = 5\,\%$`, md`Steigung 0,6: Liegt u 1 Pp unter u_n, steigt die Inflation pro Jahr um 0,6 Pp.`],
      result: md`NAIRU = 5 %.`,
    },
    {
      id: "pc-ex4",
      title: "PC-Kurve in der Produktion",
      level: "Klausurniveau",
      task: md`$\alpha = 0{,}5$, $L = 50$ Mio., $Y_n = 47{,}5$ Mio., $\pi^e = 2\,\%$. Ein Nachfrageschock erhöht Y auf 48,5 Mio. Wie hoch ist die Inflation? Wie hoch ist u?`,
      steps: [md`$\pi - \pi^e = \frac{0{,}5}{50}\cdot(48{,}5 - 47{,}5) = 0{,}01$`, md`$\pi = 3\,\%$`, md`$u_n = 1 - 47{,}5/50 = 5\,\%$, $u = 1 - 48{,}5/50 = 3\,\%$`],
      result: md`π = 3 %, u = 3 % (2 Pp unter u_n).`,
    },
    {
      id: "pc-ex5",
      title: "Ölpreisschock in der Phillipskurve",
      level: "Klausurniveau",
      task: md`Ausgangslage $\mu + z = 0{,}02$, $\alpha = 0{,}4$, $\pi^e = \pi^* = 2\,\%$, $u = u_n$. Durch einen Ölpreisschock steigt μ um 0,008. Wie verändern sich $u_n$ und die Inflation bei unverändertem u?`,
      steps: [md`Alt: $u_n = 5\,\%$, $\pi = 2\,\%$`, md`Neu: $u_n' = 0{,}028/0{,}4 = 7\,\%$`, md`Bei u = 5 %: $\pi = 2 + 2{,}8 - 2 = 2{,}8\,\%$`],
      result: md`$u_n$ steigt auf 7 %, die Inflation auf 2,8 % – bei gleicher Arbeitslosigkeit: Beginn einer Stagflation. Will die Zentralbank π* erreichen, muss u auf 7 % steigen.`,
    },
    {
      id: "pc-ex6",
      title: "Disinflation bei adaptiven Erwartungen (Vertiefung)",
      level: "Vertiefung",
      task: md`$\pi_{t-1} = 6\,\%$, $u_n = 5\,\%$, $\alpha = 0{,}5$, adaptive Erwartungen. Die Zentralbank will die Inflation in 2 Jahren auf 2 % senken. Welche Arbeitslosenquote ist jeweils nötig?`,
      steps: [md`Pro Jahr muss π um 2 Pp sinken: $-2 = -0{,}5\,(u - 5)$`, md`$u - 5 = 4 \Rightarrow u = 9\,\%$ in beiden Jahren`],
      result: md`Zwei Jahre mit 9 % Arbeitslosigkeit (je 4 Pp über u_n) – das sind die Kosten der Disinflation ohne verankerte Erwartungen.`,
    },
  ],
  checklist: [
    "Ich kann die Phillipskurve aus WS und PS herleiten und die Kausalkette erklären.",
    "Ich kenne jede Variable und weiß, was die Kurve verschiebt.",
    "Ich unterscheide ursprüngliche (θ = 0) und modifizierte (θ = 1) Phillipskurve.",
    "Ich kann u_n = (μ + z)/α und die NAIRU aus einer Regressionsgerade berechnen.",
    "Ich kann Inflationspfade bei verankerten und adaptiven Erwartungen berechnen.",
    "Ich kann die PC-Kurve in Y herleiten und im IS-LM-PC-Modell anwenden.",
    "Ich kann erklären, warum verankerte Erwartungen die Inflationsbekämpfung billiger machen.",
    "Ich kenne die kurz- und langfristige Phillipskurve (Neutralität des Geldes).",
  ],
};
