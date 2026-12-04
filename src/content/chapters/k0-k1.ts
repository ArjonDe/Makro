import type { ChapterContent } from "../types";

const md = String.raw;

export const grundlagen: ChapterContent = {
  slug: "grundlagen",
  number: 0,
  title: "Grundlagen & Syllabus",
  subtitle: "Mikro vs. Makro, Wirtschaftskreislauf, Zeithorizonte, Prüfung",
  source: "Vorlesung 01 (Syllabus), Folien 1–17",
  intro: md`Bevor es mit den Modellen losgeht, klären wir, **womit sich die Makroökonomie beschäftigt** und wie der Kurs aufgebaut ist. Der wichtigste rote Faden ist der **Zeithorizont**: Kurzfristig bestimmt die Nachfrage die Produktion, mittelfristig das Angebot (Produktionspotenzial), langfristig Kapital, Technik und Institutionen. Fast jede Klausuraufgabe lässt sich einem dieser Horizonte zuordnen.`,
  objectives: [
    "Mikro- und Makroökonomie abgrenzen und den Trugschluss der Verallgemeinerung erklären",
    "Den einfachen Wirtschaftskreislauf mit Güter- und Geldströmen beschreiben",
    "Kurze, mittlere und lange Frist mit ihren Bestimmungsgründen unterscheiden",
    "Die Phasen des Konjunkturzyklus benennen",
    "Prüfungsformat, Hilfsmittel und Notenschlüssel kennen",
  ],
  sections: [
    {
      slug: "mikro-makro",
      title: "Mikroökonomie vs. Makroökonomie",
      body: md`**Mikroökonomie** („Froschperspektive“) untersucht das Verhalten einzelner Wirtschaftssubjekte – Haushalte und Unternehmen – und ihre Interaktion auf Märkten.

**Makroökonomie** („Vogelperspektive“) untersucht **gesamtwirtschaftliche Aggregate**, z. B. Wirtschaftswachstum, Inflation und Arbeitslosigkeit, aber auch Leitzins, Konjunktur und Haushaltsdefizit.

Die Mikroökonomie ist die **Fundierung** der Makroökonomie: Aggregierte Effekte entstehen aus dem Zusammenspiel vieler einzelner Entscheidungen (z. B. Konsumentscheidungen der Familien als Basis der gesamtwirtschaftlichen Nachfrage).

### Trugschluss der Verallgemeinerung
Was für einen Einzelnen richtig ist, muss für alle zusammen nicht gelten:

| Situation | Einzelner | Alle |
|---|---|---|
| Tankstelle öffnet 2 h länger | Umsatz steigt (Kunden kommen von anderen Tankstellen) | kaum Mehrumsatz – es wird nur umverteilt |
| Ich hebe mein Geld ab | Bank bleibt solvent | **Bank Run** – die Bank geht pleite, weil sie Einlagen als Kredite verliehen hat |

Ein weiteres Beispiel aus Kapitel 2 ist das **Sparparadoxon**: Spart ein Haushalt mehr, steigt sein Vermögen; sparen alle mehr, sinkt die Nachfrage – und damit das Einkommen aller.`,
      keyPoints: [
        "Mikro = Einzelentscheidungen, Makro = Aggregate",
        "Trugschluss der Verallgemeinerung: individuell rational ≠ gesamtwirtschaftlich sinnvoll",
        "Beispiele: Tankstelle, Bank Run, Sparparadoxon",
      ],
    },
    {
      slug: "wirtschaftskreislauf",
      title: "Der einfache Wirtschaftskreislauf",
      body: md`Im **einfachen Wirtschaftskreislauf** gibt es zwei Sektoren und zwei Märkte:

- **Haushalte** kaufen und konsumieren Güter, besitzen Produktionsfaktoren (Arbeit, Boden, Kapital) und verkaufen Faktorleistungen.
- **Unternehmen** produzieren und verkaufen Güter, beschäftigen Produktionsfaktoren.
- Auf den **(Konsum-)Gütermärkten** kaufen Haushalte, verkaufen Unternehmen → *Ausgaben* der Haushalte = *Einnahmen* der Unternehmen.
- Auf den **Faktormärkten** verkaufen Haushalte Faktorleistungen → *Einkommen* (Löhne, Gewinne, Zinsen, Mieten).

**Güterströme** und **Geldströme** fließen in entgegengesetzte Richtungen, sind aber **wertgleich**. Deshalb genügt es, die Geldströme zu erfassen (so macht es die VGR, siehe Kapitel 1). Der vollständige Kreislauf mit Staat, Ausland und Finanzmärkten ist ein Klassiker der Klausur (2023 und 2025 je 15 Punkte).`,
      keyPoints: [
        "Güter- und Geldströme gegenläufig, aber wertgleich",
        "Ausgaben = Einnahmen = Einkommen",
        "Grundlage für die drei BIP-Berechnungsmethoden",
      ],
    },
    {
      slug: "zeithorizonte",
      title: "Zeithorizonte und Konjunktur",
      body: md`**Was bestimmt das gesamtwirtschaftliche Produktionsniveau?** Die Antwort hängt vom Zeithorizont ab:

| Frist | Zeitraum | Bestimmungsgründe | Kapitel |
|---|---|---|---|
| Kurze Frist | < 1 Jahr | gesamtwirtschaftliche **Güternachfrage** | 2 (IS-LM) |
| Mittlere Frist | 1–10 Jahre | gesamtwirtschaftliches **Angebot**: Produktionspotenzial, Arbeitsmarkt, strukturelle Rahmenbedingungen | 3 (IS-LM-PC) |
| Lange Frist | 10–50 Jahre | Sparrate, technisches Wissen, Bildungssystem, Institutionen | 4 (Solow) |

Die Wirtschaftsaktivität (BIP) zeigt daher drei überlagerte Bewegungen: **kurzfristige Schwankungen** um das **mittelfristige Produktionspotenzial**, das wiederum einem **langfristigen Trend** folgt.

### Konjunkturzyklus
Vier Phasen: **Aufschwung → Boom → Abschwung → Rezession** → Aufschwung … Eine **Rezession** liegt i. d. R. vor, wenn das reale BIP in **zwei aufeinanderfolgenden Quartalen schrumpft**.

### Aufbau des Kurses
1. Makroökonomische Indikatoren · 2. Kurze Frist · 3. Mittlere Frist · 4. Lange Frist · 5. Offene Volkswirtschaft`,
      keyPoints: [
        "Kurz: Nachfrage · Mittel: Angebot/Potenzial · Lang: Kapital, Technik, Institutionen",
        "Konjunkturzyklus: Aufschwung, Boom, Abschwung, Rezession",
        "Rezession: zwei Quartale mit negativem realem Wachstum",
      ],
    },
    {
      slug: "pruefung",
      title: "Lernziele, Prüfung und Organisation",
      body: md`**Lernziele des Moduls:** Fachbegriffe selbstständig erläutern · Möglichkeiten und Grenzen wirtschaftspolitischer Maßnahmen aufzeigen · kontroverse Lehrmeinungen verdeutlichen · den öffentlichen Diskurs einordnen · das gesamtwirtschaftliche Umfeld eines Unternehmens einschätzen.

**Prüfung:** Klausur **90 Minuten**, **90 Punkte** (1 Punkt ≈ 1 Minute). Hilfsmittel: **nicht-programmierbarer Taschenrechner und Formelsammlung**. Klausurrelevant sind Vorlesungen, Übungen und Online-Lernmaterial. Termin WiSe 26/27: **01.02.2027, 08:00–09:30, Audimax**, Anmeldefrist 03.01.2027.

**Hinweise aus den Altklausuren:** Werte auf **zwei Nachkommastellen**, Anteilswerte als Dezimalzahl auf **vier Nachkommastellen** runden. Rechenweg und Annahmen müssen nachvollziehbar sein, **Zeichnungen sind zu beschriften**.

**Notenschlüssel:** 86 = 1,0 · 82 = 1,3 · 77 = 1,7 · 73 = 2,0 · 68 = 2,3 · 64 = 2,7 · 59 = 3,0 · 55 = 3,3 · 50 = 3,7 · **45 = 4,0** · < 45 = 5,0.

**Bonuspunkte:** max. 9 Zusatzpunkte (Country Report international 9 P., Länderbericht national 6 P., Vortragsbesuch 3 P.) – **zählen nicht zum Bestehen**, nur zur Notenverbesserung; ein Jahr gültig.

**Workload:** 6 Credits = 180 h, davon 37,5 h Präsenz und 142,5 h Selbststudium (u. a. 50 h Wiederholung nach jedem Themenblock, 20,5 h Klausurvorbereitung).

**Literatur:** Blanchard/Illing (2025), *Makroökonomie*, 9. Aufl. (zentral); Clement et al. (2023); Sturm/Vogt (2015). Statistische Quellen: Destatis, Sachverständigenrat, Bundesbank, EZB, Eurostat, OECD, Weltbank, IWF (World Economic Outlook, Data Mapper).`,
      keyPoints: [
        "90 Minuten / 90 Punkte, 45 Punkte = bestanden (4,0)",
        "Taschenrechner + Formelsammlung erlaubt",
        "Runden: 2 Nachkommastellen, Anteile 4 Nachkommastellen",
      ],
    },
  ],
  summary: [
    "Makroökonomie analysiert Aggregate wie Wachstum, Inflation und Arbeitslosigkeit.",
    "Einzelwirtschaftlich rationales Verhalten kann gesamtwirtschaftlich unbeabsichtigte Folgen haben (Trugschluss der Verallgemeinerung).",
    "Im Wirtschaftskreislauf sind Güter- und Geldströme wertgleich.",
    "Kurze Frist: Nachfrage; mittlere Frist: Angebot; lange Frist: Wachstumsfaktoren.",
  ],
  exam: {
    share: 0,
    avgPoints: 0,
    note: "Wird nicht eigenständig geprüft, liefert aber den Wirtschaftskreislauf (Klausur 2023/2025) und die Einordnung aller Modelle.",
  },
};

export const indikatoren: ChapterContent = {
  slug: "indikatoren",
  number: 1,
  title: "Makroökonomische Indikatoren",
  subtitle: "BIP, Inflationsrate, Arbeitslosenquote",
  source: "Kapitel 1 (03.pdf), Folien 1–67; Blanchard/Illing Kap. 2.1–2.4, 3.1, 7.1, 23.3; Übungsblatt 1",
  intro: md`Bevor man über Konjunktur oder Wachstum sprechen kann, muss man **messen**. Dieses Kapitel liefert die drei zentralen Messgrößen der Makroökonomie: das **Bruttoinlandsprodukt** (Produktion), die **Inflationsrate** (Preise) und die **Arbeitslosenquote** (Arbeitsmarkt). Es ist mit durchschnittlich **27 von 90 Punkten (≈ 30 %) das klausurrelevanteste Kapitel** – und gleichzeitig das rechnerisch einfachste. Hier holst du die sichersten Punkte.`,
  objectives: [
    "Das BIP nach Entstehungs-, Verteilungs- und Verwendungsseite berechnen",
    "Den vollständigen Wirtschaftskreislauf mit Zahlen ausfüllen",
    "BIP, BNE, NNE und Volkseinkommen ineinander überführen",
    "Nominales und reales BIP (Fest- und Vorjahrespreismethode) sowie den BIP-Deflator berechnen",
    "Durchschnittliche Wachstumsraten mit dem geometrischen Mittel berechnen",
    "Preisindizes nach Laspeyres und Paasche berechnen und vergleichen",
    "VPI und BIP-Deflator unterscheiden und Messprobleme des VPI nennen",
    "Kosten der Inflation und Deflation erklären",
    "Erwerbslosen- und Erwerbsquote berechnen, ILO- und BA-Methodik unterscheiden",
    "Personen einem Arbeitsmarktstatus zuordnen",
  ],
  sections: [
    {
      slug: "vgr-und-bip",
      title: "VGR, BIP und der vollständige Wirtschaftskreislauf",
      body: md`Die **Volkswirtschaftliche Gesamtrechnung (VGR)** ist das Buchführungssystem des Staates. Ihr Maß für die gesamtwirtschaftliche Produktion ist das **Bruttoinlandsprodukt (BIP)**.

### Drei Berechnungsmethoden
1. **Entstehungsseite** (Einnahmen) – Angebotsseite
2. **Verteilungsseite** (Einkommen)
3. **Verwendungsseite** (Ausgaben) – Nachfrageseite

Alle drei führen zum selben Ergebnis, weil jeder ausgegebene Euro bei jemandem Einnahme und schließlich Einkommen ist.

### Vollständiger Wirtschaftskreislauf
Sektoren: **Staat, Haushalte, Unternehmen, Ausland**; Märkte: **Gütermärkte, Faktormärkte, Finanzmärkte**.

| Strom | von → nach |
|---|---|
| Konsumausgaben $C$ | Haushalte → Gütermärkte |
| Staatsausgaben $G$ | Staat → Gütermärkte |
| Investitionsausgaben $I$ | Unternehmen → Gütermärkte |
| Exporte $X$ | Ausland → Gütermärkte |
| Importe $IM$ | Gütermärkte → Ausland |
| Einnahmen (= BIP) | Gütermärkte → Unternehmen |
| Löhne, Zinsen, Mieten, Gewinne (= BIP) | Unternehmen → Faktormärkte → Haushalte |
| Steuern $T$ | Haushalte → Staat |
| Transfers $Tr$ | Staat → Haushalte |
| Private Ersparnis $S$ | Haushalte → Finanzmärkte |
| Kreditaufnahme Unternehmen ($= I$) | Finanzmärkte → Unternehmen |
| Staatliche Neuverschuldung | Finanzmärkte → Staat |
| Kapitalexporte / -importe | Finanzmärkte ↔ Ausland |

### Kochrezept Kreislaufaufgabe (Klausur 2023/2025)
1. $IM = X - NX$
2. $BIP = C + I + G + NX$ (= Einnahmen der Unternehmen = Faktoreinkommen der Haushalte)
3. **Haushalte:** Zufluss = Abfluss → $BIP + Tr = C + T + S$ → $T$
4. **Staat:** Defizit $= G - (T - Tr)$ = Neuverschuldung
5. **Finanzmärkte:** $S + \text{Kapitalimporte} = I + \text{Neuverschuldung} + \text{Kapitalexporte}$ → Kapitalimporte
6. **Probe:** Nettokapitalexport = Kapitalexporte − Kapitalimporte = $NX$

> **Beispiel Klausur 2023:** $C=1.500$, $I=450$, $G=550$, $X=1.500$, $NX=500$, $Tr=500$, $S=1.000$, Kapitalexporte 600 → $IM=1.000$, $BIP=3.000$, $T=1.000$, Defizit 50, Kapitalimporte 100, Nettokapitalexport $500 = NX$ ✓.`,
      keyPoints: [
        "VGR = Buchführung des Staates, Maß: BIP",
        "Drei Seiten: Entstehung, Verteilung, Verwendung",
        "Kreislauf: Jeder Sektor ist im Gleichgewicht (Zufluss = Abfluss)",
        "Nettokapitalexport = Nettoexporte",
      ],
    },
    {
      slug: "entstehung",
      title: "BIP von der Entstehungsseite",
      body: md`**Definition (i):** Das BIP ist der **Wert aller Waren und Dienstleistungen für den Endverbrauch**, die in einem bestimmten Zeitraum **im Inland** hergestellt wurden.

Achtung: **Vorleistungen** (Güter, die zur Produktion anderer Güter eingesetzt werden, z. B. Stahl) werden **nicht** gezählt – sonst **Doppelzählung**.

**Definition (ii):** Äquivalent ist das BIP die **Summe aller Mehrwerte** über alle Produktionsstufen.

$$\text{Mehrwert} = \text{Produktionswert} - \text{Vorleistungen}$$

### Beispiel Erz → Stahl → Auto
| | Erzbergwerk | Stahlhütte | VW | Summe |
|---|---|---|---|---|
| Einnahmen | 6.700 | 15.500 | 27.400 | |
| Vorleistungen | 0 | 6.700 | 15.500 | |
| **Mehrwert** | 6.700 | 8.800 | 11.900 | **27.400** |
| Löhne | 3.000 | 4.900 | 5.800 | 13.700 |
| Zinsen | 1.500 | 900 | 2.000 | 4.400 |
| Mieten | 500 | 700 | 800 | 2.000 |
| Gewinne | 1.700 | 2.300 | 3.300 | 7.300 |

Summe der Mehrwerte = Summe der Faktoreinkommen = Wert der Endprodukte = **27.400**.

### Deutschland 2025 (Entstehung)
Bruttowertschöpfung 4.104,4 Mrd. € (90,6 %) + Gütersteuern − Gütersubventionen 425,4 Mrd. € (9,4 %) = **BIP 4.529,7 Mrd. €**.

> **Klausur 2024 (Aufgabe 1):** Fabriken mit Produktionswerten 35 €, 15 €, 100 € (Gut 3 nutzt Gut 1 und 2 als Vorleistung), Löhne 25/10/40 € → Endverbrauch 100 €; Mehrwerte 35 + 15 + 50 = 100 €; Verteilung: Löhne 75 € + Gewinne 25 € = 100 €.`,
      keyPoints: [
        "Nur Endprodukte zählen – keine Vorleistungen",
        "Mehrwert = Produktionswert − Vorleistungen",
        "Σ Mehrwerte = Σ Endprodukte = Σ Faktoreinkommen",
      ],
    },
    {
      slug: "verteilung-bne",
      title: "Verteilungsseite, BNE, NNE und Volkseinkommen",
      body: md`Das BIP ist auch die **Summe aller Einkommen** (Arbeits- und Kapitaleinkommen), nach Korrektur um Primäreinkommen, Abschreibungen, indirekte Steuern und Subventionen.

### Inlands- vs. Inländerkonzept
- **BIP** (engl. GDP): Wert aller Leistungen, die **im Inland** erbracht wurden (Inlandskonzept). Gut für Produktion und Konjunkturanalyse.
- **BNE – Bruttonationaleinkommen** (engl. GNP, früher Bruttosozialprodukt): Einkommen aller **Inländer** (Inländerkonzept). Gut für die Frage „Welches Einkommen ist Inländern entstanden?“

$$BNE = BIP + \text{Saldo der Primäreinkommen}$$
Saldo = Primäreinkommen der Inländer aus dem Ausland − Primäreinkommen der Ausländer aus dem Inland.

- BNE > BIP, wenn Inländer im Ausland mehr verdienen als Ausländer im Inland (Deutschland 2015: +2,9 %).
- BIP > BNE, wenn viel Wertschöpfung an Ausländer fließt (Irland 2015: −16,3 %, Konzernsitze).
- In der geschlossenen Volkswirtschaft gilt BIP = BNE.

### Beispiele (Klausurklassiker)
| Vorgang | BIP | BNE |
|---|---|---|
| Tschechischer Pendler arbeitet bei BMW in München | DE ↑ | CZ ↑ |
| Münchner erhält Dividende einer US-IT-Firma | USA ↑ | DE ↑ |
| Schweizer Pendler bei PKW-Hersteller in DE | DE ↑ | CH ↑ |
| Aachener Ingenieur arbeitet in Maastricht | NL ↑ | DE ↑ |
| Londoner Börsenhändler erhält Thyssen-Krupp-Dividende | DE ↑ | UK ↑ |

### Weitere Einkommenskonzepte (Deutschland 2025, Mrd. €)
| | |
|---|---|
| BIP | 4.529,7 |
| + Saldo der Primäreinkommen | 161,2 |
| = **BNE** | 4.690,9 |
| − Abschreibungen | 918,3 |
| = **Nettonationaleinkommen (NNE)** | 3.772,6 |
| − Produktions- und Importabgaben + Subventionen | 404,2 |
| = **Volkseinkommen** | 3.368,4 |
| davon Arbeitnehmerentgelt | 2.472,1 |
| davon Unternehmens- und Vermögenseinkommen | 896,3 |

**NNE** ist ein besserer Indikator für den Lebensstandard, weil Abschreibungen keine verfügbaren Ressourcen sind. Das **Volkseinkommen** korrigiert zusätzlich um staatliche Eingriffe (indirekte Steuern, Subventionen).`,
      keyPoints: [
        "BIP = Inlandskonzept, BNE = Inländerkonzept",
        "BNE = BIP + Saldo der Primäreinkommen",
        "BIP ist NICHT immer größer als BNE",
        "NNE = BNE − Abschreibungen; Volkseinkommen = NNE − (T_ind − Subv.)",
      ],
    },
    {
      slug: "verwendung",
      title: "BIP von der Verwendungsseite",
      body: md`Das BIP entspricht dem **Wert aller Ausgaben** im Inland – das gesamte Einkommen wird wieder verausgabt. Man kann daher sagen: **BIP = gesamte Nachfrage**.

$$BIP = C + I + G + X - IM$$

| Komponente | Deutschland 2025 | Anteil |
|---|---|---|
| Private Konsumausgaben $C$ (inkl. Organisationen ohne Erwerbszweck: Gewerkschaften, Kirchen, Parteien) | 2.449,1 | **54,0 %** |
| Konsumausgaben des Staates $G$ (Bund, Länder, Gemeinden – **ohne Transfers**) | 1.012,8 | 22,4 % |
| Bruttoinvestitionen $I$ (Bau 466,0; Ausrüstungen 270,7; sonstige 178,4; Vorratsveränderungen 52,4) | 967,5 | 21,4 % |
| = Inländische Verwendung | 4.429,4 | |
| + Außenbeitrag $NX = X - IM$ (X 1.816,0; IM 1.715,7) | 100,3 | 2,2 % |
| = BIP | 4.529,7 | 100 % |

- **Investitionen** umfassen Anlageinvestitionen (Maschinen, Bauten, **auch privater Wohnungsbau**) und **Vorratsveränderungen** (produziert, aber nicht verkauft).
- **Exporte**: Kauf inländischer Güter durch Ausländer; **Importe**: Kauf ausländischer Güter durch Inländer.
- $X > IM$: Handelsbilanzüberschuss; $X < IM$: Handelsbilanzdefizit.

### Typische Zuordnungsaufgabe (Ü1.2)
| Transaktion | betroffene Komponente | BIP |
|---|---|---|
| Rentner kauft Lederhose (inländisch) | C ↑ | ↑ |
| Eltern kaufen **neues** Haus | I ↑ | ↑ |
| VW verkauft Auto **aus dem Lager** | C ↑, I ↓ (Vorrat) | – |
| Currywurst im Stadion | C ↑ | ↑ |
| Onkel verkauft gebrauchte Plattensammlung | – (keine neue Produktion) | – |
| Eltern kaufen australischen Wein | C ↑, IM ↑ | – |
| Porsche aus laufender Produktion an Amerikaner | X ↑ | ↑ |
| Bundeswehr kauft Panzer von Rheinmetall | G ↑ | ↑ |`,
      keyPoints: [
        "BIP = C + I + G + X − IM",
        "Konsum ≈ 54 % des BIP (rund die Hälfte)",
        "G ohne Transferzahlungen",
        "Gebrauchtwaren und Lagerverkäufe erhöhen das BIP nicht",
      ],
    },
    {
      slug: "nominal-real",
      title: "Nominales vs. reales BIP und Wachstumsraten",
      body: md`**Nominales BIP:** Bewertung zu **jeweiligen Preisen** der Periode $t$:
$$BIP_t = \sum_{i=1}^{n} p_t^i q_t^i$$
1991: 1.579,8 Mrd. €, 2021: 3.570,6 Mrd. € → +126 %? Achtung, **Preiseffekte**!

**Reales BIP (Festpreismethode):** Bewertung zu **konstanten Preisen eines Basisjahres**:
$$Y_t = \sum_{i=1}^{n} p_0^i q_t^i$$

| Jahr | Menge | Preis | nominal | real (Preise Jahr 0) | Deflator |
|---|---|---|---|---|---|
| 0 | 10 | 20.000 € | 200.000 € | 200.000 € | 1,00 |
| 1 | 12 | 24.000 € | 288.000 € | 240.000 € | 1,20 |
| 2 | 13 | 26.400 € | 343.200 € | 260.000 € | 1,32 |

### Problem der Festpreismethode
Systematische Trends bei Mengen und relativen Preisen (z. B. Computer werden billiger und mehr gekauft) führen dazu, dass die **Wachstumsraten vom Basisjahr abhängen**. Im Bundesbank-Beispiel wächst das reale BIP mit Basis 2000 um 4,5/5,3/6,0 %, mit Basis 2003 um −1,1/−0,8/−0,1 %!

**Lösung (seit 2005): Vorjahrespreismethode („Kettenindex“)**
$$Y_t = Y_{t-1}\cdot\frac{\sum_i p_{t-1}^i q_t^i}{\sum_i p_{t-1}^i q_{t-1}^i}$$
Vorteile: berücksichtigt Änderungen der Preisstruktur, Wachstumsraten unabhängig vom Basisjahr (im Beispiel 4,5/2,6/1,3 %).

### Wachstumsraten
- Absolutes Wachstum: $\Delta x = x_t - x_{t-1}$
- Wachstumsrate: $g_t = \left(\frac{x_t}{x_{t-1}} - 1\right)\cdot 100$
- Über $n$ Perioden: $g_{0,n} = \left(\frac{x_n}{x_0} - 1\right)\cdot 100$
- **Durchschnittliche** Wachstumsrate = **geometrisches Mittel**:
$$\bar g_{0,n} = \left[\left(\frac{x_n}{x_0}\right)^{\frac{1}{n-1}} - 1\right]\cdot 100$$
$n$ = Anzahl betrachteter **Jahre**, also $n-1$ Wachstums**perioden** (2021–2024 = 4 Jahre = 3 Perioden).

> **Warum nicht arithmetisch?** 1991–2021: geometrisch $(3.570,6/1.579,8)^{1/30}-1 = 2,76\,\%$. Arithmetisch $126{,}02\,\%/30 = 4,20\,\%$. Probe: $1.579,8\cdot1,0276^{30} \approx 3.570,6$ ✓, aber $1.579,8\cdot1,042^{30} = 5.428,75$ ✗.

Langfristig suggerieren **nominale** Wachstumsraten seit 1990 einen Rückgang des Wachstums – die **realen** Raten zeigen, dass dies vor allem an größerer Preisstabilität liegt. Entscheidend ist das reale Wachstum.`,
      keyPoints: [
        "Nominal: laufende Preise (Mengen- UND Preiseffekte)",
        "Real: Preise des Basisjahres (nur Mengeneffekte)",
        "Seit 2005 Vorjahrespreismethode (Kettenindex)",
        "Durchschnittswachstum immer geometrisch mit n−1 Perioden",
      ],
    },
    {
      slug: "grenzen-bip",
      title: "Grenzen des BIP und alternative Wohlstandsindikatoren",
      body: md`Das BIP ist ein **guter, aber kein perfekter** Wohlstandsmaßstab.

### Was das BIP nicht (richtig) erfasst
1. **Aktivitäten ohne Marktpreise:** Hausarbeit, Kindererziehung, Ehrenamt
2. **Staatliche Wertschöpfung** wird nur zu Produktionskosten bewertet (z. B. Hochschulbildung)
3. **Naturkatastrophen und Kriege** können das BIP erhöhen (Hochwasser 2021 NRW: Aufräumarbeiten, Reparaturen)
4. **Verteilungsblindheit:** BIP pro Kopf ist ein arithmetisches Mittel und sagt nichts über die Einkommensverteilung
5. **Umweltqualität / Nachhaltigkeit** („Wohlstand auf Pump“)
6. **Schattenwirtschaft:** Wertschöpfung, die nicht ins offizielle BIP eingeht

### Alternativen
- **Nationaler Wohlfahrtsindex (NWI)** – berücksichtigt u. a. Verteilung, Hausarbeit, Umweltschäden
- **Human Development Index (HDI)** – Lebenserwartung, Bildung, Einkommen; **hohe positive Korrelation mit dem BIP pro Kopf**

### Warum trotzdem BIP?
- Transparente, **manipulationssichere** Berechnung
- **Regionale und internationale Vergleichbarkeit**
- **Lange Zeitreihen** für intertemporale Vergleiche
- Hohe Korrelation mit anderen Wohlstandsmaßen`,
      keyPoints: [
        "Drei Nennungen genügen in der Klausur: Hausarbeit/Ehrenamt, Umwelt, Verteilung",
        "Gegenargument: vergleichbar, transparent, lange Zeitreihen",
      ],
    },
    {
      slug: "inflation",
      title: "Inflation: Bedeutung, Kosten und Hyperinflation",
      body: md`**Inflation** ist der **Anstieg des allgemeinen Preisniveaus**, **Deflation** das Sinken. Die **Inflationsrate** ist die Rate, mit der das Preisniveau steigt:
$$\pi_t = \frac{P_t - P_{t-1}}{P_{t-1}}\cdot 100 = \left(\frac{P_t}{P_{t-1}} - 1\right)\cdot 100$$

### Warum sich Ökonomen für Inflation interessieren
- Nicht alle Preise steigen gleichmäßig (Löhne, Renten, Mieten, Zinsen) → nominale und reale Größen fallen auseinander → **Umverteilung von Vermögen**. Bei **unerwarteter** Inflation gewinnen **Schuldner**, es verlieren **Gläubiger** (Rückzahlung in entwertetem Geld).
- **Geldillusion:** systematische Verwechslung von nominal und real → falsche Entscheidungen (Geldanlage, Gehaltsverhandlung).
- **Kalte Progression:** Mit steigendem Nominaleinkommen rutschen Steuerpflichtige in höhere Steuerstufen, obwohl ihr Realeinkommen konstant bleibt.
- **Deflation ist nicht erstrebenswert:** ähnliche oder größere Probleme (Geldpolitik stößt an die Nullzinsgrenze, Nominallohnsenkungen sind schwer durchsetzbar).
- „Optimale“ Inflationsrate: Konsens **rund 2 %**. Diskussionspunkt: **Indexierung** (automatische Anpassung von Löhnen/Verträgen an die Inflation).

### Beispiel unerwartete Inflation (Ü1.8: erwartet 2 %, tatsächlich 6 %)
| Betroffener | Wirkung |
|---|---|
| Arbeitnehmer mit 2-jährigem Tarifvertrag | **Nachteil** – Reallohn sinkt |
| Hausbesitzer mit fester Hypothek | **Vorteil** – reale Schuldenlast sinkt |
| Rentner mit festverzinslichen Staatsanleihen | **Nachteil** – Realzins sinkt |
| Bundesregierung (Schuldner) | **Vorteil** – reale Staatsschuld sinkt, höhere Steuereinnahmen (kalte Progression) |

### Exkurs: Hyperinflation 1923
**Hyperinflation:** Inflationsrate **> 50 % pro Monat**. Deutschland 1922/23: rund **322 % pro Monat**. Ursache: hohe Staatsverschuldung → Regierung verlangt Kauf von Staatsanleihen durch die Zentralbank → **Geldschöpfung („Druckerpresse“)** → Preisanstieg → Geldentwertung. Ausweg Ende 1923: neue Währung (**Rentenmark**) und Zentralbank mit **Gelddruckverbot**, Entlassung eines Drittels der Staatsbediensteten, Aussetzen/Reduktion der Reparationen.`,
      keyPoints: [
        "Unerwartete Inflation nützt Schuldnern, schadet Gläubigern",
        "Geldillusion, kalte Progression, Umverteilung",
        "Zielinflation ≈ 2 %, Deflation ebenfalls schädlich",
        "Hyperinflation > 50 % pro Monat",
      ],
    },
    {
      slug: "preisindizes",
      title: "Preisindizes: Laspeyres, Paasche, VPI und BIP-Deflator",
      body: md`Mit vielen Gütern braucht man einen **gewichteten** Preisindex. Das ungewichtete Mittel der Preismesszahlen $p_1^i/p_0^i$ (im Vier-Güter-Beispiel 21 %) ist irreführend.

### Laspeyres – „Lass‘ sein!“ (konstanter Warenkorb der Basisperiode)
$$P_t^L = \frac{\sum p_t^i q_0^i}{\sum p_0^i q_0^i}$$

### Paasche – „Pass‘ an!“ (aktuelle Mengen der Berichtsperiode)
$$P_t^P = \frac{\sum p_t^i q_t^i}{\sum p_0^i q_t^i}$$

### Vier-Güter-Beispiel
| Gut | $p_0$ | $q_0$ | $p_1$ | $q_1$ |
|---|---|---|---|---|
| Brot | 3,50 €/kg | 30 kg | 3,70 €/kg | 32 kg |
| Eier | 0,30 €/Stück | 5 | 0,40 €/Stück | 5 |
| Kartoffeln | 1,50 €/kg | 45 kg | 1,30 €/kg | 60 kg |
| Milch | 1,20 €/l | 28 l | 1,90 €/l | 21 l |

- Laspeyres: $224{,}70 / 207{,}60 = 1{,}0824$ → **8,24 %**
- Paasche: $238{,}30 / 228{,}70 = 1{,}0420$ → **4,20 %**

**Interpretation:** Laspeyres kann Änderungen im Konsumverhalten infolge von Preisänderungen nicht abbilden (**Substitutionsverzerrung**): Milch wird teurer und weniger gekauft, behält aber ihr hohes Gewicht → Laspeyres **überschätzt**, Paasche (eher) **unterschätzt** die Teuerung.

### Verbraucherpreisindex (VPI)
- Entwicklung der Preise aller im Inland **konsumierten** Güter („Preisindex der Lebenshaltung“)
- Grundlage: **Warenkorb** mit **Wägungsschema** aus dem Basisjahr (aktuell 2020) → **VPI ist ein Laspeyres-Index**
- $\pi_t = \frac{VPI_t - VPI_{t-1}}{VPI_{t-1}}\cdot 100$ (August 2026: 2,9 %)
- **HVPI**: harmonisierter VPI für den Euroraum (Ziel der EZB)

**Probleme des VPI:**
1. **Neue Güter** (Smartphone) → Anpassung des Warenkorbs (1980 Heimcomputer, 1991 CD-Player, 2000 DSL-Tarife …)
2. **Qualitätsverbesserungen** → **hedonischer Preisindex** (Prozessor 3,0 → 3,3 GHz = +10 % Qualität; Preise +15 % → bereinigt nur +5 %). Gefahr: Manipulationsspielraum. USA seit 1995.
3. **Substitutionsverzerrung** → Überschätzung der Inflation um **1–2 Prozentpunkte**

Aus der Presse (FAZ 2023): Die Umstellung des VPI von Basis 2015 auf 2020 änderte das Wägungsschema und korrigierte die Inflationsrate 2022 von 7,9 % auf 6,9 %.

### BIP-Deflator
$$De_t = \frac{BIP_t}{Y_t}\cdot 100 = \frac{\sum p_t^i q_t^i}{\sum p_0^i q_t^i}\cdot 100$$
Idee: Der Unterschied zwischen nominalem und realem BIP geht auf Preise zurück. **Der BIP-Deflator ist ein Paasche-Index** aller **im Inland produzierten** Güter (auch Staat und Investitionen, **keine Importe**).

> Beispiel: $De_{2021} = 3.571/3.186 = 1{,}121$; $De_{2020} = 3.332/3.097 = 1{,}076$ → $\pi = 4{,}18\,\%$.

| | VPI | BIP-Deflator |
|---|---|---|
| Indextyp | Laspeyres | Paasche |
| Güter | Konsum privater Haushalte (inkl. Importe) | gesamte Inlandsproduktion (ohne Importe) |
| Verlauf | meist sehr ähnlich | |`,
      keyPoints: [
        "Laspeyres: Mengen der Basisperiode (VPI)",
        "Paasche: Mengen der Berichtsperiode (BIP-Deflator)",
        "Laspeyres ≥ Paasche wegen Substitutionsverzerrung",
        "VPI-Probleme: neue Güter, Qualität, Substitution",
      ],
    },
    {
      slug: "arbeitslosigkeit",
      title: "Messung der Arbeitslosigkeit",
      body: md`### Grundbegriffe
$$L = N + U \qquad u = \frac{U}{L} \qquad \text{Erwerbsquote} = \frac{L}{AKP}$$
- $L$ Erwerbspersonen, $N$ Erwerbstätige, $U$ Erwerbslose, $u$ Erwerbslosen-/Arbeitslosenquote
- **Arbeitskräftepotenzial** $AKP$: Bevölkerung im erwerbsfähigen Alter (15–65)
- **Nicht-Erwerbspersonen**: im erwerbsfähigen Alter, weder arbeitend noch suchend (Studierende ohne Job, Hausfrauen/-männer, entmutigte Arbeitslose)
- **Nicht-Erwerbsfähige**: < 15 oder > 65 Jahre

| Deutschland 2019 (Mio.) | |
|---|---|
| Bevölkerung | 83,2 |
| AKP (15–65) | 53,7 |
| Erwerbspersonen $L$ | 46,5 (= 45,1 Erwerbstätige + 1,4 Erwerbslose) |
| Nicht-Erwerbspersonen | 7,2 |
| Erwerbsquote | 46,5/53,7 = **0,8659** |
| Erwerbslosenquote | 1,4/46,5 = **0,0301** |

**Interpretationsproblem (Ü1.10):** Sinkt die Erwerbstätigenzahl auf 43 Mio. und ziehen sich Menschen entmutigt zurück ($L$ = 45), steigt $u$ nur auf 4,44 % statt 7,53 % – die Quote **unterschätzt** die Verschlechterung (**entmutigte Arbeitnehmer**, prozyklische Erwerbsquote).

### ILO vs. BA
| Kriterium | ILO (international) | BA (§ 16 SGB III) |
|---|---|---|
| Erhebung | Befragung, **Stichprobe**, Monatsdurchschnitte | Daten der BA, **Totalerhebung**, Stichtag |
| Beschäftigungslos | < 1 h/Woche, **15–74 Jahre** | **< 15 h/Woche**, 15 bis Renteneintritt (67) |
| Aktive Suche | Beschäftigung ≥ 1 h gesucht, Suchschritte in den **letzten 4 Wochen** | ≥ 15 h/Woche gesucht, Vermittler überzeugt |
| Verfügbarkeit | Aufnahme **innerhalb von 2 Wochen** | arbeitsbereit und -fähig |
| Meldung | **unabhängig** von Meldung | **persönliche Meldung** bei BA/Grundsicherung erforderlich |

Die ILO-Quote liegt **meist unter** der BA-Quote.

### Zuordnungsbeispiele (BA-Methodik)
- Student ohne Job, sucht nicht → **Nicht-Erwerbsperson**
- 32 h/Woche befristet angestellt → **Erwerbstätiger**
- Arbeitslos gemeldet, sucht aktiv, sofort verfügbar → **Erwerbsloser**
- Auszubildende, 40 h/Woche → **Erwerbstätige** (Ausbildungsverhältnis)
- Teilzeit 20 h, Vertrag läuft aus → **Erwerbstätige** (noch)
- Entmutigt, Suche eingestellt → **Nicht-Erwerbsperson**
- Arbeitslos gemeldet, in Umschulung → **Nicht-Erwerbsperson** (statistisch nicht arbeitslos, da nicht sofort verfügbar)
- Selbstständiger DJ zwischen Aufträgen → **Erwerbstätiger**

### Dynamik von Arbeitsmärkten
**Bestandsgröße** (zu einem Zeitpunkt, z. B. Arbeitslosenquote) vs. **Stromgröße** (pro Zeiteinheit, z. B. Entlassungen, Einstellungen). Dieselbe Quote kann einen **aktiven** Arbeitsmarkt (viele Zu- und Abgänge) oder einen **„sklerotischen“** Arbeitsmarkt (wenig Bewegung, viele **Langzeitarbeitslose**) abbilden. Anteil Langzeitarbeitsloser: Dänemark 21 %, Griechenland 70 %, USA 14 %.

### Ausblick
- **Okun’sches Gesetz** (Zielharmonie): hohes BIP-Wachstum ↔ sinkende Arbeitslosigkeit. Euroraum 1999–2023: $\Delta u = 0{,}12 - 0{,}21\,g_Y$ (R² = 0,46): +1 % Wachstum senkt die Quote um 0,21 Prozentpunkte.
- **Phillipskurve** (Zielkonflikt): sinkende Arbeitslosigkeit ↔ steigende Inflation (→ Kapitel 3).
- Die Arbeitslosenquote ist ein **Spätindikator** der Konjunktur, kein Frühindikator.`,
      keyPoints: [
        "u = U/L, Erwerbsquote = L/AKP",
        "ILO: Stichprobe, 1 h, 4 Wochen Suche, 2 Wochen verfügbar, keine Meldung nötig",
        "BA: Totalerhebung, < 15 h, Meldung erforderlich",
        "Arbeitslosenquote = Spätindikator",
      ],
    },
  ],
  summary: [
    "Das BIP kann von der Entstehungs-, Verteilungs- und Verwendungsseite erfasst werden – alle drei Wege führen zum gleichen Ergebnis.",
    "Nominales BIP = Endprodukte zu laufenden Preisen (Mengen- und Preiseffekte); reales BIP = zu konstanten Preisen (nur Mengeneffekte).",
    "BNE = BIP + Saldo der Primäreinkommen; BIP ist nicht immer größer als BNE.",
    "Inflation ist der Anstieg des allgemeinen Preisniveaus; gemessen mit VPI (Laspeyres, Konsumgüter) oder BIP-Deflator (Paasche, Inlandsproduktion).",
    "Inflation verteilt Vermögen um und verursacht Verzerrungen (Geldillusion, kalte Progression).",
    "Erwerbspersonen = Erwerbstätige + Erwerbslose; Erwerbslosenquote = Erwerbslose / Erwerbspersonen.",
    "Nach ILO ist erwerbslos, wer keine Arbeit hat und in den letzten vier Wochen aktiv gesucht hat; die BA verlangt zusätzlich eine Meldung.",
  ],
  exam: {
    share: 0.3,
    avgPoints: 27.3,
    note: "In allen vier Altklausuren geprüft (21–29,5 Punkte): Wirtschaftskreislauf mit Zahlen (2023, 2025), BIP Entstehung/Verteilung (2024), nominal/real/Deflator/Laspeyres (2022), BIP vs. BNE-Fälle (2023), ILO/BA (2025) sowie 3–4 Richtig/Falsch-Aussagen pro Klausur.",
  },
};
