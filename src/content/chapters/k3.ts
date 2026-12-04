import type { ChapterContent } from "../types";

const md = String.raw;

export const mittlereFrist: ChapterContent = {
  slug: "mittlere-frist",
  number: 3,
  title: "Mittlere Frist",
  subtitle: "Arbeitsmarkt, Phillipskurve und IS-LM-PC-Modell",
  source: "Kapitel 3 (Mittlere Frist), Folien 1–61; Blanchard/Illing Kap. 7.3–7.5, 8, 9; Übungsblatt 3",
  intro: md`In der **mittleren Frist** (1–10 Jahre) passen sich Löhne und Preise an. Die Produktion kehrt zum **Produktionspotenzial** $Y_n$ zurück, das von der **natürlichen Arbeitslosenquote** $u_n$ abhängt. Wir leiten $u_n$ aus **Lohn- und Preissetzung** ab, verbinden Arbeitslosigkeit und Inflation über die **Phillipskurve** und kombinieren alles im **IS-LM-PC-Modell**. Prüfungsrelevant mit ≈ 16 Punkten – fast immer als **Grafik-und-Verbal-Aufgabe** (Staatsausgabenerhöhung mit verankerten vs. adaptiven Erwartungen, 2023 und 2025).`,
  objectives: [
    "Natürliche und konjunkturelle Arbeitslosigkeit mit ihren Unterformen unterscheiden und Politikansätze zuordnen",
    "Lohnsetzung (WS) und Preissetzung (PS) erklären und die natürliche Arbeitslosenquote berechnen",
    "Wirkungen von z und μ auf u_n und Y_n grafisch und rechnerisch zeigen",
    "Die Phillipskurve herleiten und ursprüngliche von modifizierter Phillipskurve unterscheiden",
    "Inflationspfade bei verankerten und adaptiven Erwartungen berechnen",
    "NAIRU aus einer Regressionsgerade berechnen, die Beveridge-Kurve interpretieren",
    "Das IS-LM-PC-Modell mit dem 4-Schritte-Lösungsschema anwenden und Pfeiltabellen ausfüllen",
    "Neutralität des Geldes, Crowding-out, Taylor-Regel und Stagflation erklären",
  ],
  sections: [
    {
      slug: "potenzial-arbeitslosigkeit",
      title: "Produktionspotenzial und Arten von Arbeitslosigkeit",
      body: md`In der mittleren Frist entspricht die Produktion dem **Produktionspotenzial** – dem Produktionsniveau bei **normaler Auslastung** aller Produktionsfaktoren (v. a. Arbeit) und gegebenen strukturellen Rahmenbedingungen. Kurzfristig erzeugen Schocks **Produktionslücken**: positiv ($Y > Y_n$, Boom) oder negativ ($Y < Y_n$, Rezession).

### Arten von Arbeitslosigkeit
| Grundart | Unterform | Ursache | Ansatzpunkt |
|---|---|---|---|
| **Natürliche (strukturelle)** $u_n$ | **Sockel** – friktionell / saisonal | Jobsuche braucht Zeit; Saisongeschäft (Bau, Tourismus) | Vermittlung, flexible Arbeitszeit |
| | **Institutionell** | Lohnersatzleistungen, Mindestlohn, Kündigungsschutz | Arbeitsmarktreformen |
| | **Mismatch** | Qualifikation (Telefonistin), Sektor (Bergbau), Region (Ost-West) passen nicht zu offenen Stellen | Weiterbildung, Mobilität |
| **Konjunkturelle** $u - u_n$ | – | zu geringe gesamtwirtschaftliche Nachfrage | **Fiskal- und Geldpolitik** |

$$u = u_n + (u - u_n)$$

### Zuordnungsbeispiele (Ü3.1)
- Skilehrer nach Saisonende → saisonal (Sockel)
- Konjunkturflaute, weniger Neuwagen → **konjunkturell**
- Elektriker im Osten, Stellen in Stuttgart, will nicht umziehen → Mismatch **regional**
- Pflegefachkraft nach Umzug wartet auf Zusagen → **friktionell**
- Braunkohle-Ausstieg, Pflege/Bau suchen Personal → Mismatch **sektoral/qualifikatorisch**
- Fertigungsroboter ersetzen Arbeit → Mismatch (technologisch/qualifikatorisch)
- Längere Bezugsdauer Arbeitslosengeld → **institutionell**`,
      keyPoints: [
        "u = u_n + (u − u_n)",
        "Natürlich: Sockel, institutionell, Mismatch → Strukturpolitik",
        "Konjunkturell → Fiskal-/Geldpolitik",
      ],
    },
    {
      slug: "ws-ps",
      title: "Lohnsetzung, Preissetzung und natürliche Arbeitslosenquote",
      body: md`**Kernidee:** Arbeitslosigkeit beeinflusst die Löhne, die Löhne beeinflussen die Preise – so hängen Arbeitsmarkt und Inflation zusammen.

### Lohnsetzung (WS, „Arbeitnehmerseite“)
Einflüsse: **Tarifverhandlungen**, **gesetzliche Regulierung** (Arbeitslosengeld, Mindestlohn, Kündigungsschutz, Lohnnebenkosten) und der **Reservationslohn** (Lohn, bei dem ein Arbeitnehmer indifferent zwischen Arbeit und Arbeitslosigkeit ist; der Staat beeinflusst ihn z. B. über das Arbeitslosengeld). Unternehmen zahlen oft mehr als den Reservationslohn → **Effizienzlöhne** (Henry Ford: produktivere, motiviertere Beschäftigte).
$$W = P^e\,F(u, z),\quad \frac{\partial F}{\partial u} < 0,\; \frac{\partial F}{\partial z} > 0 \qquad\text{z. B. } W = P^e(1 - \alpha u + z)$$
- $P^e$ ↑ → höhere Lohnforderungen (Inflationsausgleich)
- $u$ ↑ → schwächere Verhandlungsposition → niedrigere Löhne
- $z$ ↑ (Arbeitslosengeld, Kündigungsschutz, Mindestlohn) → Reservationslohn ↑ → Löhne ↑
- $\alpha$: Stärke der Reaktion von $W$ auf $u$

### Preissetzung (PS, „Arbeitgeberseite“)
Produktionsfunktion $Y = N$ (ein Erwerbstätiger produziert eine Einheit) → Lohnstückkosten = $W$; Aufschlag $\mu$:
$$P = (1 + \mu)\,W$$
$\mu$ spiegelt **Marktmacht** wider (weniger Wettbewerb → $\mu$ ↑). **Höhere Energie- und Rohstoffkosten wirken wie $\mu$ ↑.**

### Natürliche Arbeitslosenquote
Mittelfristig sind Erwartungen korrekt ($P^e = P$). Division durch $P$:
- WS: $\frac{W}{P} = F(u, z)$ – fällt mit $u$
- PS: $\frac{W}{P} = \frac{1}{1+\mu}$ – **unabhängig von $u$**, horizontale Gerade

Im Schnittpunkt (WS = PS):
$$F(u_n, z) = \frac{1}{1+\mu}\quad\Rightarrow\quad 1 - \alpha u_n + z = \frac{1}{1+\mu}\quad\Rightarrow\quad u_n = \frac{1 + z - \frac{1}{1+\mu}}{\alpha}$$
$u_n$ hängt **nicht** von Fiskal- oder Geldpolitik ab.

### Komparative Statik
- **$z$ ↑** (z. B. höheres/längeres Arbeitslosengeld): Reservationslohn ↑ → WS nach oben → **$u_n$ ↑**
- **$\mu$ ↑** (Marktmacht, Energiekosten): $W/P$ ↓ → PS nach unten → Reallohn unter Reservationslohn → **$u_n$ ↑**

### Zahlenbeispiele
- Folie 16: $\alpha = 4$, $\mu = 0{,}25$, $z = 0{,}2$: $u_n = (1{,}2 - 0{,}8)/4 = $ **0,10**, $W/P = 1/1{,}25 = 0{,}8$
- Ü3.2: $\alpha = 5$, $z = 0{,}15$, $\mu = 0{,}25$, $L = 45$ Mio.: $W/P = 0{,}8$; WS-Achsenabschnitt $1 + z = 1{,}15$; $u_n = 0{,}35/5 = $ **0,07**; $N_n = Y_n = 45\cdot 0{,}93 = $ **41,85 Mio.**
  - $z = 0{,}10$: $u_n = 0{,}06$, $Y_n = 42{,}3$ (+0,45 Mio.)
  - $\mu = 0{,}28$: $W/P = 0{,}78125$, $u_n = 0{,}07375$, $Y_n = 41{,}68$ Mio.
  - Tatsächliche Quote 9 % → konjunkturell $9 - 7 = 2$ Prozentpunkte; die Arbeitslosengeld-Reform senkt nur $u_n$, gegen die konjunkturelle hilft Fiskal-/Geldpolitik.

### Vom Arbeitsmarkt zum Produktionspotenzial
$$u = \frac{U}{L} = 1 - \frac{N}{L}\;\Rightarrow\; N_n = L(1 - u_n)\;\Rightarrow\; Y_n = N_n = L(1 - u_n)$$
$L = 40$ Mio., $u_n = 5\,\%$ → $Y_n = 38$ Mio. **Hohe natürliche Arbeitslosigkeit = niedriges Produktionspotenzial.**

### Was erklärt das Modell – und was nicht?
Es erklärt die **natürliche** Arbeitslosigkeit (wirkt über $z$ und $\mu$; Therapie: Strukturreformen – **nicht naturgegeben, politisch veränderbar**). Die **konjunkturelle** Arbeitslosigkeit ($P \ne P^e$, $u \ne u_n$, Nachfrageschwankungen) erklärt erst die Phillipskurve.`,
      keyPoints: [
        "WS: W = Pᵉ(1 − αu + z); PS: P = (1+μ)W",
        "u_n = (1 + z − 1/(1+μ))/α",
        "z ↑ oder μ ↑ ⇒ u_n ↑ ⇒ Y_n ↓",
        "Y_n = L(1 − u_n)",
      ],
    },
    {
      slug: "phillipskurve",
      title: "Die Phillipskurve",
      body: md`*Ausführlich im eigenen Lernmodul „Die Phillipskurve vollständig erklärt“.*

Setzt man die Lohnsetzung in die Preissetzung ein, $P = P^e(1+\mu)(1 - \alpha u + z)$, und formt in Raten um, erhält man:
$$\pi_t = \pi_t^e + (\mu + z) - \alpha u_t$$
Bei gegebener erwarteter Inflation führt $u$ ↑ zu $\pi$ ↓: Höhere Arbeitslosigkeit schwächt die Verhandlungsmacht → niedrigere Nominallöhne → niedrigere Lohnstückkosten → niedrigere Preise.

### Versionen
- **Vor 1970** passte die Kurve in Deutschland hervorragend (1959–1970). Helmut Schmidt 1972: „Lieber 5 % Inflation als 5 % Arbeitslosigkeit.“
- **Nach 1970** verschwand der Zusammenhang: (1) **Ölpreisschocks** (Kosten ↑ → Preise ↑ und Produktion ↓), (2) **geänderte Erwartungsbildung**.
- Erwartungsbildung: $\pi_t^e = (1 - \theta)\pi^* + \theta\,\pi_{t-1}$
  - $\theta = 0$: **fest verankert**, $\pi^e = \pi^*$ → **ursprüngliche** Phillipskurve $\pi_t = \pi^* + (\mu+z) - \alpha u_t$ (Niveau von $\pi$ vs. $u$)
  - $\theta = 1$: **adaptiv**, $\pi^e = \pi_{t-1}$ → **modifizierte (akzelerierende)** Phillipskurve $\pi_t - \pi_{t-1} = (\mu+z) - \alpha u_t$ (**Änderung** von $\pi$ vs. $u$) → Zweitrundeneffekte, **Lohn-Preis-Spirale**
  - In den 1970ern stieg $\theta$ von 0 auf 1; DE/USA 1970–1995: negative Beziehung zwischen $u$ und $\Delta\pi$.
- **Seit den 1990ern:** Inflationsziel (meist 2 %) erreicht → Erwartungen wieder **verankert** → wieder negative Beziehung $u$–$\pi$ (Euroraum/USA 1999–2019). **Achtung:** Bei starker, anhaltender Zielverfehlung können Erwartungen sich wieder lösen (2021–2023).

### Phillipskurve und natürliche Arbeitslosigkeit
$u_n$ ist die Quote, bei der Erwartungen erfüllt werden ($\pi = \pi^e$): $0 = (\mu + z) - \alpha u_n$:
$$u_n = \frac{\mu + z}{\alpha}\qquad\Rightarrow\qquad \pi_t - \pi_t^e = -\alpha(u_t - u_n)$$
- $u > u_n$ → Inflation sinkt unter die Erwartung; $u < u_n$ → Inflation steigt darüber.
- $\mu$ ↑ oder $z$ ↑ → $u_n$ ↑ → Phillipskurve verschiebt sich nach oben/rechts.

### NAIRU und Beveridge-Kurve
**NAIRU** (Non-Accelerating Inflation Rate of Unemployment): bei adaptiven Erwartungen die Quote, bei der die Inflation konstant bleibt ($\pi_t - \pi_{t-1} = 0$). Aus Regressionsgeraden 1970–1995:
- Deutschland: $\pi - \pi_{-1} = 1{,}05\,\% - 0{,}24u$ → $u_n = 1{,}05/0{,}24 \approx 4{,}4\,\%$
- USA: $5{,}5\,\% - 0{,}83u$ → $u_n \approx 6{,}6\,\%$
- Grafisch: Schnittpunkt der modifizierten PC mit der Abszisse. Nur grobe Schätzung (niedriges Bestimmtheitsmaß). Interpretation: Ein erheblicher Teil der Arbeitslosigkeit ist strukturell.
- **NAWRU** (EU-Kommission) Deutschland ≈ 3,4 % – die Arbeitslosigkeit 2025 ist überwiegend strukturell.

**Warum messen?** Die Diagnose – konjunkturell oder natürlich – bestimmt die Therapie.

**Beveridge-Kurve:** Quote offener Stellen vs. Arbeitslosenquote (direkt beobachtbar!). **Bewegung entlang** der Kurve (offene Stellen ↓, Arbeitslose ↑) → **konjunkturell**; **Verschiebung nach außen** (mehr Arbeitslose bei gleich vielen offenen Stellen) → **natürliche** Arbeitslosigkeit ↑ (Mismatch). Deutschland Okt. 2026: 2,96 Mio. Arbeitslose bei 654.000 offenen Stellen.`,
      keyPoints: [
        "π = πᵉ + (μ + z) − αu",
        "u_n = (μ + z)/α ⇒ π − πᵉ = −α(u − u_n)",
        "θ = 0 verankert (ursprünglich), θ = 1 adaptiv (modifiziert)",
        "NAIRU: Δπ = 0",
      ],
    },
    {
      slug: "is-lm-pc",
      title: "Das IS-LM-PC-Modell",
      body: md`**Aufgabe:** IS-LM (liefert $Y$ und $i$) um die Phillipskurve ergänzen.
- Problem 1: Die PC verbindet $u$ und $\pi$ → Lösung: **PC in $Y$** umschreiben
- Problem 2: IS-LM hatte konstante Preise → Lösung: **Nominalzins, Realzins, Fisher-Gleichung**

### PC-Kurve
Produktionslücke und Arbeitslosigkeit: $Y - Y_n = L(1-u) - L(1-u_n) = -L(u - u_n)$, also
$$-\frac{Y - Y_n}{L} = u - u_n \qquad\Rightarrow\qquad \pi_t - \pi_t^e = \frac{\alpha}{L}(Y - Y_n)$$
Steigend: $Y > Y_n$ → $u < u_n$ → höhere Lohnforderungen → höhere Kosten → Preisdruck → $\pi > \pi^e$.

### Fisher-Gleichung
- **Nominalzins** $i$: in Geldeinheiten; **Realzins** $r$: in Einheiten eines Warenkorbs
$$r \approx i - \pi^e$$
Für Investitionen (IS) zählt der **Realzins** $r$; die Zentralbank steuert den **Nominalzins** $i$. Je höher $\pi^e$, desto größer die Lücke zwischen $i$ und $r$.

### Die drei Gleichungen
- **IS:** $Y = C(Y - T) + I(Y, r) + G$
- **LM:** $r = \bar i - \pi^e$ (Zinssteuerung)
- **PC:** $\pi - \pi^e = \frac{\alpha}{L}(Y - Y_n)$

**Natürlicher (neutraler) Zins $r_n$:** der Realzins, bei dem $Y = Y_n$.

### Lösungsschema in 4 Schritten
1. **Schock:** Welche Kurve verschiebt sich? Nachfrage ($G$, $T$, $c_0$) → IS; Leitzins → LM; Ölpreis → $Y_n$ und PC
2. **Kurze Frist:** neues $Y$ im IS-LM-Diagramm ablesen → Produktionslücke → PC: $\pi - \pi^e > 0$ oder $< 0$?
3. **Erwartungen:** verankert: $\pi^e$ bleibt, $r$ konstant, Inflation bleibt erhöht, steigt nicht weiter. Adaptiv: $\pi^e$ ↑ ⇒ $r = i - \pi^e$ ↓ ⇒ $Y$ ↑ weiter ⇒ Inflation steigt immer schneller
4. **Mittlere Frist:** Zentralbank setzt $r = r_n$ ⇒ $Y = Y_n$, Inflation stabil

Ergebnis als **Pfeiltabelle** (Y, u, π, r, i): ↑ steigt, ↓ sinkt, – unverändert ggü. Ausgangslage.

### Anwendung 1: Expansive Fiskalpolitik ($G$ ↑)
IS nach rechts; bei konstantem Zins $Y > Y_n$ (A → B), $\pi > \pi^e$. Mittelfristig steigt der natürliche Zins auf $r_n'$, die Zentralbank erhöht den Zins → $Y = Y_n$.

| | Y | u | π | r | i |
|---|---|---|---|---|---|
| Kurze Frist | ↑ | ↓ | ↑ | – | – |
| Mittlere Frist – verankert | – | – | – | ↑ | ↑ |
| Mittlere Frist – adaptiv | – | – | ↑ | ↑ | ↑ |

Mittelfristig gleiches $Y$, aber höherer Zins: **private Investitionen werden verdrängt (Crowding-out)** – die Nachfrage besteht mehr aus $G$, weniger aus $I$.

### Anwendung 2: Expansive Geldpolitik ($r$ ↓)
LM nach unten, $I$ ↑, $Y > Y_n$, $\pi > \pi^e$. Mittelfristig hebt die Zentralbank den Zins wieder auf $r_n$.

| | Y | u | π | r | i |
|---|---|---|---|---|---|
| Kurze Frist | ↑ | ↓ | ↑ | ↓ | ↓ |
| Mittlere Frist – verankert | – | – | – | – | – |
| Mittlere Frist – adaptiv | – | – | ↑ | – | ↑ |

### Die Rolle der Erwartungen
- **Verankert** ($\pi^e = \pi^*$): Zentralbank setzt $r = r_n$ (B → C) → $Y = Y_n$, Inflation wieder bei $\pi^*$.
- **Adaptiv** ($\pi^e = \pi_{t-1}$): In C ist die erwartete Inflation höher als $\pi^*$. Um sie zu senken, muss die Zentralbank vorübergehend $r > r_n$ setzen (D) → **Rezession** ($Y_{t+1} < Y_n$); erst dann sinkt die Inflation.
- ⇒ **Verankerte Erwartungen machen Inflationsbekämpfung billiger.**

### Neutralität des Geldes
Mittelfristig beeinflusst Geldpolitik nur **nominale** Größen ($\pi$, $i$), nicht **reale** ($Y_n$, $u_n$, $r_n$). $Y_n$ und $u_n$ bestimmt der Arbeitsmarkt ($z$, $\mu$). Geldpolitik kann $Y$ nur **vorübergehend** über $Y_n$ heben. **Dauerhaft weniger Arbeitslosigkeit gibt es nur durch Strukturreformen** ($z$ ↓, $\mu$ ↓).

### Taylor-Regel
$$i = r_n + \pi + 0{,}5(\pi - \pi^*) + 0{,}5\,\frac{Y - Y_n}{Y_n}$$
Neutraler Nominalzins $r_n + \pi$; Inflation über Ziel → Zins rauf; Boom → Zins rauf, Rezession → Zins runter. **Taylor-Prinzip:** steigt $\pi$ um 1 Pp, erhöht die Zentralbank $i$ um **1,5 Pp** – nur so steigt auch der **Realzins** und dämpft die Nachfrage.

> Euroraum Okt. 2026 ($r_n = 0{,}5\,\%$, $\pi^* = 2\,\%$, Lücke 0): Gesamtinflation 4,0 % → Taylor-Zins **5,5 %**; Kerninflation 2,5 % → **3,25 %**; EZB-Einlagesatz 2,50 %. Warum darunter? Inflation v. a. energiegetrieben (+20,8 %, **Angebotsschock**), Erwartungen weitgehend verankert; dennoch zwei Zinserhöhungen 2026 gegen Zweitrundeneffekte.

### Anwendung 3: Ölpreisschock (Angebotsschock)
Ein steigender Ölpreis wirkt wie $\mu$ ↑: PS-Gerade nach unten → Reallohn ↓ → $u_n$ ↑ → $Y_n$ ↓ → PC verschiebt sich nach **links**.
- Kurze Frist: Bei unverändertem Zins bleibt $Y$ gleich (A = B), liegt aber **über** dem neuen $Y_n'$ → $\pi > \pi^e$.
- Mittlere Frist: Zentralbank erhöht den Zins auf $r_n'$ → $Y$ sinkt auf $Y_n'$, $u$ steigt auf $u_n'$.
- Auf dem Weg von B nach C: **Stagflation** (Produktion sinkt, Inflation hoch). **Dilemma:** Kontraktive Geldpolitik senkt die Inflation – aber auch die Produktion weiter.

| | Y | u | π | r | i |
|---|---|---|---|---|---|
| Kurze Frist | – | – | ↑ | – | – |
| Mittlere Frist – verankert | ↓ | ↑ | – | ↑ | ↑ |
| Mittlere Frist – adaptiv | ↓ | ↑ | ↑ | ↑ | ↑ |

Ölpreisschocks: 1973/74, 1979/80, 2000er, 2022, 2026. Deutschland 1973–75: Deflator 6,6/7,3/5,5 %, Wachstum 5,8/0,1/−1,3 %; 2021–24: Deflator 2,7/6,4/6,7/3,1 %, Wachstum 3,9/1,8/−0,9/−0,0 %.

**Zentrale Fragen für die EZB heute:** (1) Sind die Inflationserwartungen fest verankert oder adaptiv? (2) Ist der Schock temporär oder dauerhaft?

**Aus der Presse:** EZB-Direktorin Schnabel (2022): Die Zentralbank muss handeln, bevor sich hohe Inflation in den Erwartungen festsetzt und eine Lohn-Preis-Spirale entsteht. Braunberger (FAZ 2022): Nach dem Ölschock 1973 hielt die Bundesbank die Inflation unter 7 % (kurze Rezession), während Länder mit lockerer Politik 16–23 % Inflation hatten – Inflation muss früh und konsequent bekämpft werden.`,
      keyPoints: [
        "PC: π − πᵉ = (α/L)(Y − Y_n)",
        "Fisher: r = i − πᵉ",
        "4 Schritte: Schock – kurze Frist – Erwartungen – mittlere Frist",
        "Mittelfristig: Y = Y_n, r = r_n; Geld ist neutral",
        "Fiskalpolitik → Crowding-out; Ölpreis → Stagflation",
      ],
    },
  ],
  summary: [
    "Arbeitslosigkeit = natürliche (Sockel, institutionell, Mismatch) + konjunkturelle (u − u_n).",
    "Der Reallohn aus der Lohnsetzung sinkt mit u; der Reallohn aus der Preissetzung ist konstant; WS = PS bestimmt u_n.",
    "u_n steigt mit z (Arbeitslosengeld, Kündigungsschutz) und μ (Marktmacht, Energiekosten) – sie ist durch Strukturreformen beeinflussbar.",
    "Y_n = L(1 − u_n).",
    "Phillipskurve π = πᵉ + (μ+z) − αu: Liegt u unter u_n, steigt die Inflation über die erwartete.",
    "Verankerte Erwartungen: ursprüngliche PC (π vs. u); adaptive Erwartungen: modifizierte PC (Δπ vs. u).",
    "Kurzfristig bestimmt die Nachfrage Y (IS-LM); eine positive Lücke lässt die Inflation steigen (PC). Mittelfristig Y = Y_n, r = r_n.",
    "Fiskalpolitik: mittelfristig Crowding-out; Geld ist mittelfristig neutral.",
    "Taylor-Prinzip: Zins stärker erhöhen als die Inflation steigt.",
    "Angebotsschocks senken Y_n und führen zu Stagflation; verankerte Erwartungen machen die Bekämpfung billiger.",
  ],
  exam: {
    share: 0.18,
    avgPoints: 16.3,
    note: "IS-LM-PC mit Staatsausgabenerhöhung, verankert vs. adaptiv, Zentralbank in t+4 (2023: 20 P., 2025: 15 P.); Ölpreisschock (2022 noch als AS-AD, 20 P.); R/F zu Phillipskurve, Outputlücke, Strukturreformen, adaptiven Erwartungen, Effizienzlöhnen, Neutralität des Geldes.",
  },
};
