# Makro Kompakt – Lernplattform Makroökonomie

Interaktive Lernplattform zur Vorlesung **Makroökonomie** (Prof. Dr. Erhardt, FH Südwestfalen, WiSe 2026/27).
Klausur: **Montag, 01.02.2027, 08:00–09:30 Uhr, Audimax** – 90 Minuten, 90 Punkte.

**Online:** https://arjonde.github.io/Makro/ – Link öffnen und loslegen, ohne Anmeldung. Der Lernstand wird im Browser gespeichert.

Grundlage aller Inhalte ist die fachliche Wissenslandkarte in [`docs/WISSENSLANDKARTE.md`](docs/WISSENSLANDKARTE.md), erstellt aus Vorlesungsfolien (Kapitel 0–5), Übungsblättern, Formelsammlung und den Altklausuren SoSe 2022–2025.

## Funktionen

| Bereich | Inhalt |
|---|---|
| **Kapitel 0–5** | Einführung, Lernziele, ausführliche Erklärungen je Abschnitt, „Das Wichtigste“, Zusammenfassung, Klausurhinweise, Formeln, Begriffe, Folienfragen, Notizen; Abschnitte als gelernt markieren |
| **Phillipskurve** | Eigenes Lernmodul (Geschichte, Herleitung, Variablen, Erwartungen, NAIRU, Friedman/Phelps, PC-Kurve, Empirie, Fehler, Strategie) mit 5 interaktiven Grafiken, 6 Übungsaufgaben und Checkliste |
| **Glossar** | 206 Begriffe mit Definition, Erklärung, Beispiel, Formel, Kapitel, Klausurrelevanz und Synonymen |
| **Formeldatenbank** | 74 Formeln (F01–F74) mit Variablen, Rechenbeispiel, Klausuraufgabe mit Lösungsweg, typischen Fehlern, Merkhilfe; Kennzeichnung „steht in der Formelsammlung“ |
| **Folienfragen** | 53 Fragen aus den Folien mit Kurzantwort, ausführlicher Antwort, Modellbezug und Klausurantwort |
| **Quiz** | 133 Fragen: Multiple Choice, Richtig/Falsch (alle 40 Original-Aussagen der Altklausuren + 27 Ergänzungen), Lückentext, Rechenaufgaben; 3 Schwierigkeitsstufen; „Nur Fehler wiederholen“ |
| **Karteikarten** | 333 Karten (Begriffe, Formeln, Folienfragen) mit Spaced Repetition (SM-2, Status Neu → Lernen → Wiederholen → Beherrscht), Tastatursteuerung |
| **Klausuren** | 4 Altklausuren (2022–2025) + 10 Probeklausuren, je 90 Punkte, mit Musterlösungen und Modellgrafiken |
| **Prüfungsmodus** | 90-Minuten-Timer, automatische Zwischenspeicherung (Antworten + Restzeit), Fortsetzen nach Neuladen, automatische Korrektur (Zahlen mit Toleranz, R/F, Pfeiltabellen), Selbstbewertung offener Teile, Note nach Notenschlüssel, Fehleranalyse und Empfehlungen |
| **Klausuranalyse** | Punkte je Kapitel und Jahr, Aufgabentypen, Themenhäufigkeit, Formelhäufigkeit, Muster, Lernplan, Notenschlüssel |
| **Dashboard** | Fortschritt je Kapitel, fällige Karten, Trefferquote, Ø Note, Stärken/Schwächen, Lernplan, Aktivität, Diagramme, „Weiterlernen, wo du aufgehört hast“ |
| **Lern-Assistent** | Beantwortet Fragen direkt aus den Unterlagen: passende Definition, Formel mit Rechenbeispiel und die besten Fundstellen, jeweils verlinkt |
| **Volltextsuche** | Über Kapitel, Glossar, Formeln, Folienfragen, Quizfragen und das Phillipskurven-Modul |
| **Persönlich** | Notizen auf jeder Seite (automatische Speicherung), Favoriten, Dark Mode, responsives Layout, Animationen |
| **Lernstand** | Fortschritt, Karten, Notizen, Favoriten, Prüfungsversuche und die zuletzt besuchte Seite werden im Browser gespeichert; Sicherung als Datei exportieren/importieren (Profil-Menü oben rechts) |

## Technik

- **Next.js 15** als **statischer Export** (`output: "export"`) – das Ergebnis sind reine HTML-, CSS- und JavaScript-Dateien, kein Server nötig
- **React 19**, **TypeScript**, **Tailwind CSS** + Komponenten im **shadcn/ui**-Stil (Radix UI), **Framer Motion**, **Recharts**, **KaTeX** (Formeln)
- **Zustand** mit `persist` – alle persönlichen Daten liegen im `localStorage` des Browsers
- Hosting: **GitHub Pages**, gebaut und veröffentlicht per GitHub Actions

### Projektstruktur

```
docs/
  WISSENSLANDKARTE.md  fachliche Grundlage (Themen, Formeln, Klausurthemen, Zusammenhänge)
  DEPLOYMENT.md        Veröffentlichung auf GitHub Pages
src/
  content/             Single Source of Truth aller Lerninhalte (TypeScript)
    chapters/          Kapitel 0–5 mit Abschnitten
    glossary/          Glossar
    formulas/          Formeldatenbank
    exams/             Altklausuren (past.ts), Probeklausur-Generator (mock.ts), Bausteine (blocks.ts)
    phillips.ts        Lernmodul Phillipskurve
    questions.ts, rfStatements.ts, slideQuestions.ts, flashcards.ts, examAnalysis.ts, gradingScale.ts
  lib/                 Inhalte, SRS, Bewertung, Suche, Lern-Assistent, Statistiken, Prüfungsversuche
  store/               Zustand-Stores (Lernstand im Browser, Einstellungen, Quiz-Sitzung, Prüfung)
  components/          UI-Bausteine, Layout, Quiz, Karteikarten, Prüfung, Diagramme, Phillips-Widgets
  app/
    (app)/             alle Seiten
.github/workflows/
  pages.yml            Bauen und Veröffentlichen auf GitHub Pages
```

## Lokal starten

Voraussetzung: **Node.js ≥ 20.11** (empfohlen: aktuelle LTS).

```bash
npm install
npm run dev
```
→ http://localhost:3000 öffnen.

### Nützliche Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm run build` | statischer Export nach `out/` |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run lint` | ESLint |

## Inhalte ändern

Alle Inhalte liegen als TypeScript in `src/content` und werden beim Build direkt in die Seiten übernommen. Die IDs von Quizfragen und Karteikarten sind stabil (abgeleitet aus Slug bzw. Code), daher bleiben Lernstände erhalten.

Probeklausuren werden deterministisch aus Aufgabenvorlagen erzeugt (`src/content/exams/mock.ts`); jede Klausur wird beim Laden auf genau 90 Punkte geprüft.

## Bewertung im Prüfungsmodus

- **Rechenfelder**: Punkte werden auf die Felder einer Teilaufgabe aufgeteilt; jedes Feld hat eine Toleranz (Rundung). Eingabe mit Komma oder Punkt.
- **Richtig/Falsch** und **Multiple Choice**: volle Punkte bei korrekter Antwort.
- **Pfeiltabellen** (IS-LM-PC, Mundell-Fleming): Punkte je Zelle.
- **Offene Teilaufgaben** (Grafik + Erklärung): Selbstbewertung nach der Abgabe anhand von Musterlösung, Modellgrafik und Bewertungskriterien; die Note wird sofort neu berechnet.
- **Notenschlüssel** (90 P.): ≥ 86 → 1,0 · 82 → 1,3 · 77 → 1,7 · 73 → 2,0 · 68 → 2,3 · 64 → 2,7 · 59 → 3,0 · 55 → 3,3 · 50 → 3,7 · 45 → 4,0 · darunter 5,0.

## Lern-Assistent

`src/lib/tutor.ts` + `src/components/tutor/tutor-chat.tsx`: Zu jeder Frage werden über die Volltextsuche die passendsten Stellen ermittelt. Die Antwort setzt sich aus der Glossar-Definition (mit Erklärung, Beispiel, Klausurhinweis), der passenden Formel mit Rechenbeispiel und weiteren Fundstellen zusammen. Alles läuft im Browser, ohne externen Dienst.

## Deployment

Siehe [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) (GitHub Pages über GitHub Actions).
