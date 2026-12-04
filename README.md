# Makro Kompakt – Lernplattform Makroökonomie

Interaktive Lernplattform zur Vorlesung **Makroökonomie** (Prof. Dr. Erhardt, FH Südwestfalen, WiSe 2026/27).
Klausur: **Montag, 01.02.2027, 08:00–09:30 Uhr, Audimax** – 90 Minuten, 90 Punkte.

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
| **Prüfungsmodus** | 90-Minuten-Timer, automatische Zwischenspeicherung (Antworten + Restzeit), Fortsetzen nach Neuanmeldung, automatische Korrektur (Zahlen mit Toleranz, R/F, Pfeiltabellen), Selbstbewertung offener Teile, Note nach Notenschlüssel, Fehleranalyse und Empfehlungen |
| **Klausuranalyse** | Punkte je Kapitel und Jahr, Aufgabentypen, Themenhäufigkeit, Formelhäufigkeit, Muster, Lernplan, Notenschlüssel |
| **Dashboard** | Fortschritt je Kapitel, fällige Karten, Trefferquote, Ø Note, Stärken/Schwächen, Lernplan, Aktivität, Diagramme, „Weiterlernen, wo du aufgehört hast“ |
| **KI-Tutor** | Antwortet auf Basis der Kursinhalte (Retrieval über die Volltextsuche + vollständige Kursreferenz im Systemprompt), streamt die Antwort, verlinkt Quellen. Ohne API-Schlüssel: Dokumentmodus mit den besten Fundstellen |
| **Volltextsuche** | Über Kapitel, Glossar, Formeln, Folienfragen, Quizfragen und das Phillipskurven-Modul |
| **Persönlich** | Notizen auf jeder Seite (automatische Speicherung), Favoriten, Dark Mode, responsives Layout, Animationen |
| **Konto** | Registrierung/Anmeldung (E-Mail + Passwort); Fortschritt, Karten, Notizen, Favoriten, Prüfungsversuche und die zuletzt besuchte Seite werden dauerhaft gespeichert |

## Technik

- **Next.js 15** (App Router, Server Components, Route Handlers), **React 19**, **TypeScript**
- **Tailwind CSS** + Komponenten im **shadcn/ui**-Stil (Radix UI), **Framer Motion**, **Recharts**, **KaTeX** (Formeln)
- **Prisma** + **PostgreSQL**, **NextAuth** (Credentials, JWT, bcrypt), **Zustand** (lokaler UI-, Quiz- und Prüfungszustand)
- **Claude API** (`@anthropic-ai/sdk`) für den KI-Tutor – Standardmodell `claude-opus-5-5`, Prompt Caching auf dem Systemprompt, serverseitiger Fallback bei abgelehnten Anfragen

### Projektstruktur

```
prisma/
  schema.prisma        Datenmodell (Inhalte + Nutzerdaten)
  seed.ts              lädt alle Inhalte aus src/content in die Datenbank
docs/
  WISSENSLANDKARTE.md  fachliche Grundlage (Themen, Formeln, Klausurthemen, Zusammenhänge)
  DEPLOYMENT.md        Anleitung GitHub + Vercel
src/
  content/             Single Source of Truth aller Lerninhalte (TypeScript)
    chapters/          Kapitel 0–5 mit Abschnitten
    glossary/          Glossar
    formulas/          Formeldatenbank
    exams/             Altklausuren (past.ts), Probeklausur-Generator (mock.ts), Bausteine (blocks.ts)
    phillips.ts        Lernmodul Phillipskurve
    questions.ts, rfStatements.ts, slideQuestions.ts, flashcards.ts, examAnalysis.ts, gradingScale.ts
  lib/                 Auth, Prisma, SRS, Bewertung, Suche, Tutor, Statistiken
  store/               Zustand-Stores (Einstellungen, Quiz-Sitzung, Prüfung)
  components/          UI-Bausteine, Layout, Quiz, Karteikarten, Prüfung, Diagramme, Phillips-Widgets
  app/
    (auth)/            Login, Registrierung
    (app)/             alle geschützten Seiten
    api/               Route Handler (auth, register, progress, quiz, cards, notes, favorites, exams, tutor, search, user)
  middleware.ts        Zugriffsschutz
```

## Installation (lokal)

Voraussetzungen: **Node.js ≥ 20.11** (empfohlen: aktuelle LTS) und eine **PostgreSQL**-Datenbank (lokal, Docker oder kostenlos bei Neon/Supabase).

1. Abhängigkeiten installieren
   ```bash
   npm install
   ```
2. Umgebungsvariablen anlegen
   ```bash
   cp .env.example .env
   ```
   und in `.env` ausfüllen:
   - `DATABASE_URL` und `DIRECT_URL` – Verbindungs-URL der Datenbank (lokal beide gleich)
   - `NEXTAUTH_SECRET` – zufälliger Wert, z. B. `openssl rand -base64 32`
   - `NEXTAUTH_URL` – lokal `http://localhost:3000`
   - optional `ANTHROPIC_API_KEY` für den KI-Tutor (ohne Schlüssel läuft er im Dokumentmodus); optional `ANTHROPIC_MODEL`
3. Datenbankschema anlegen
   ```bash
   npm run db:push
   ```
   (alternativ mit Migrationshistorie: `npm run db:migrate -- --name init`)
4. Lerninhalte laden
   ```bash
   npm run db:seed
   ```
5. Entwicklungsserver starten
   ```bash
   npm run dev
   ```
   → http://localhost:3000 öffnen, registrieren, loslegen.

Lokale PostgreSQL per Docker (optional):
```bash
docker run --name makro-db -e POSTGRES_PASSWORD=makro -e POSTGRES_DB=makro -p 5432:5432 -d postgres:16
```
dann `DATABASE_URL="postgresql://postgres:makro@localhost:5432/makro?schema=public"` (und `DIRECT_URL` identisch).

### Nützliche Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm run build` / `npm start` | Produktions-Build / -Server |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run lint` | ESLint |
| `npm run db:seed` | Inhalte neu laden (idempotent, Nutzerdaten bleiben erhalten) |
| `npm run db:studio` | Datenbank im Browser ansehen |

## Inhalte ändern

Alle Inhalte liegen als TypeScript in `src/content`. Nach einer Änderung `npm run db:seed` ausführen – der Seed aktualisiert vorhandene Einträge und entfernt gelöschte. Die IDs von Quizfragen und Karteikarten sind stabil (abgeleitet aus Slug bzw. Code), daher bleiben Lernstände erhalten.

Probeklausuren werden deterministisch aus Aufgabenvorlagen erzeugt (`src/content/exams/mock.ts`); jede Klausur wird beim Laden auf genau 90 Punkte geprüft.

## Bewertung im Prüfungsmodus

- **Rechenfelder**: Punkte werden auf die Felder einer Teilaufgabe aufgeteilt; jedes Feld hat eine Toleranz (Rundung). Eingabe mit Komma oder Punkt.
- **Richtig/Falsch** und **Multiple Choice**: volle Punkte bei korrekter Antwort.
- **Pfeiltabellen** (IS-LM-PC, Mundell-Fleming): Punkte je Zelle.
- **Offene Teilaufgaben** (Grafik + Erklärung): Selbstbewertung nach der Abgabe anhand von Musterlösung, Modellgrafik und Bewertungskriterien; die Note wird sofort neu berechnet.
- **Notenschlüssel** (90 P.): ≥ 86 → 1,0 · 82 → 1,3 · 77 → 1,7 · 73 → 2,0 · 68 → 2,3 · 64 → 2,7 · 59 → 3,0 · 55 → 3,3 · 50 → 3,7 · 45 → 4,0 · darunter 5,0.

## KI-Tutor

`src/app/api/tutor/route.ts` + `src/lib/tutor.ts`:
- Der Systemprompt enthält Regeln und die komplette Kursreferenz (Gliederung, Glossar, Formeln) und wird mit `cache_control` (1 h) zwischengespeichert – Folgeanfragen lesen ihn günstig aus dem Cache.
- Je Frage werden die passendsten Stellen über die Volltextsuche abgerufen und mitgeschickt; die Quellen werden unter der Antwort verlinkt.
- Modell über `ANTHROPIC_MODEL` (Standard `claude-opus-5-5`). Bei einer Ablehnung durch die Sicherheitsfilter übernimmt serverseitig ein Ersatzmodell (`fallbacks: "default"`).
- Der Verlauf wird pro Nutzer in der Datenbank gespeichert.

## Deployment

Siehe [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) (GitHub + Vercel + Neon/Vercel Postgres).
