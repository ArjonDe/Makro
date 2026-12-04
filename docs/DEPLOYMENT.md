# Deployment: GitHub + Vercel

Diese Anleitung bringt die Plattform in etwa 15 Minuten online. Benötigt werden ein GitHub-Konto, ein Vercel-Konto (Hobby-Plan reicht) und eine PostgreSQL-Datenbank (z. B. Neon – kostenlos, auch direkt über den Vercel Marketplace).

## 1. Repository auf GitHub anlegen

```bash
git init
git add .
git commit -m "Makro Kompakt: erste Version"
git branch -M main
git remote add origin https://github.com/<dein-name>/makro-kompakt.git
git push -u origin main
```

`.env` steht in `.gitignore` und wird **nicht** hochgeladen – Zugangsdaten gehören nur in die Vercel-Einstellungen.

## 2. Datenbank anlegen

**Variante A – über Vercel (empfohlen):** Im Vercel-Projekt → *Storage* → *Create Database* → **Neon (Postgres)** wählen und mit dem Projekt verbinden. Vercel setzt dann automatisch u. a. `DATABASE_URL` (mit Connection Pooling) und `DATABASE_URL_UNPOOLED`.
Lege zusätzlich die Variable `DIRECT_URL` mit dem Wert von `DATABASE_URL_UNPOOLED` an (Prisma nutzt sie für Schemaänderungen).

**Variante B – Neon direkt:** Auf neon.tech ein Projekt anlegen, Region *Frankfurt (eu-central-1)* wählen. Aus dem Dashboard kopieren:
- *Pooled connection* → `DATABASE_URL`
- *Direct connection* → `DIRECT_URL`

(Supabase funktioniert genauso: Pooler-URL auf Port 6543 mit `?pgbouncer=true` als `DATABASE_URL`, direkte URL auf Port 5432 als `DIRECT_URL`.)

## 3. Projekt in Vercel importieren

1. vercel.com → *Add New…* → *Project* → GitHub-Repository auswählen.
2. Framework wird als **Next.js** erkannt. Build Command (`npm run build`, führt `prisma generate` aus) und Output bleiben unverändert.
3. Unter *Environment Variables* setzen (für *Production* und *Preview*):

| Variable | Wert |
|---|---|
| `DATABASE_URL` | Pooled-URL der Datenbank |
| `DIRECT_URL` | direkte (nicht gepoolte) URL |
| `NEXTAUTH_SECRET` | Ergebnis von `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `https://<dein-projekt>.vercel.app` (nach dem ersten Deploy bekannt; später ggf. eigene Domain) |
| `ANTHROPIC_API_KEY` | optional, für den KI-Tutor |
| `ANTHROPIC_MODEL` | optional, Standard `claude-opus-5-5` |

4. *Deploy* klicken.

## 4. Schema und Inhalte in die Produktionsdatenbank laden

Einmalig von deinem Rechner aus (mit den Produktions-URLs):

```bash
DATABASE_URL="<pooled-url>" DIRECT_URL="<direct-url>" npx prisma db push
DATABASE_URL="<pooled-url>" DIRECT_URL="<direct-url>" npm run db:seed
```

Tipp: Mit der Vercel CLI lassen sich die Variablen lokal holen:

```bash
npm i -g vercel
vercel link
vercel env pull .env.production.local
npx dotenv -e .env.production.local -- npx prisma db push
npx dotenv -e .env.production.local -- npm run db:seed
```

Danach die Seite öffnen, registrieren – fertig.

## 5. Updates

- **Code ändern:** committen und `git push` – Vercel baut automatisch neu (Pull Requests bekommen eine Preview-URL).
- **Inhalte ändern** (`src/content/**`): pushen **und** den Seed erneut gegen die Produktionsdatenbank ausführen (Schritt 4, nur `db:seed`). Lernstände bleiben erhalten.
- **Schema ändern** (`prisma/schema.prisma`): lokal `npm run db:migrate -- --name <beschreibung>` und in Produktion `npm run db:deploy` – oder bei einem Ein-Personen-Projekt einfach `prisma db push`.

## 6. Checkliste bei Problemen

| Symptom | Ursache / Lösung |
|---|---|
| Login leitet immer wieder zum Login | `NEXTAUTH_URL` stimmt nicht mit der aufgerufenen Domain überein oder `NEXTAUTH_SECRET` fehlt |
| Fehlerseite „Datenbank nicht erreichbar“ | `DATABASE_URL` falsch oder Schema nicht angelegt (Schritt 4) |
| Seiten sind leer (keine Kapitel) | Seed wurde nicht ausgeführt |
| Build bricht mit Prisma-Fehler ab | `postinstall`/`build` führen `prisma generate` aus – prüfen, ob `prisma` in den devDependencies installiert wird |
| Tutor antwortet nur mit Fundstellen | `ANTHROPIC_API_KEY` nicht gesetzt (Dokumentmodus) |
| Tutor bricht nach ~10 s ab | Hobby-Plan-Zeitlimit; `maxDuration` ist auf 120 s gesetzt – im Vercel-Projekt *Functions → Max Duration* prüfen |

## Sicherheit

- Passwörter werden mit bcrypt (Kostenfaktor 12) gehasht; Sitzungen sind signierte JWTs.
- Alle Seiten außer Login/Registrierung sind per Middleware geschützt, alle API-Routen prüfen die Sitzung selbst und greifen nur auf Daten des angemeldeten Nutzers zu.
- Im Prüfungsmodus werden die Lösungen nicht an den Browser übertragen; die Korrektur erfolgt serverseitig bei der Abgabe.
