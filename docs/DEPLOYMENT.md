# Veröffentlichung auf GitHub Pages

Makro Kompakt ist eine **statische Website**: Next.js erzeugt beim Build fertige HTML-, CSS- und JavaScript-Dateien (Ordner `out/`). Es gibt keinen Server und keine Datenbank – der Lernstand wird im Browser (localStorage) gespeichert. GitHub Pages kann die Seite deshalb direkt ausliefern:

**https://arjonde.github.io/Makro/**

## So funktioniert die Veröffentlichung

Der Workflow `.github/workflows/pages.yml` läuft bei jedem Push auf `main` (oder manuell unter *Actions → Website bauen und veröffentlichen → Run workflow*):

1. **Entpacken** – liegt im Repository eine Datei `makro.zip`, ersetzt der Workflow alle Projektdateien (außer `.github/`) durch den Inhalt der Zip-Datei, löscht die Zip-Datei und committet das Ergebnis. So lassen sich Updates ohne Git über *Add file → Upload files* hochladen.
2. **Bauen** – `npm ci` und `npm run build` mit `BASE_PATH=/<Repository-Name>`.
3. **Veröffentlichen** – der Ordner `out/` wird auf GitHub Pages bereitgestellt.

Einmalig nötig: *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.

## Updates einspielen

**Mit Git (empfohlen):**
```bash
git add -A
git commit -m "Inhalte aktualisiert"
git push
```

**Ohne Git:** Projektordner (ohne `node_modules`, `.next`, `out`) als `makro.zip` packen – die Dateien müssen direkt in der Zip-Wurzel liegen, nicht in einem Unterordner – und auf `https://github.com/<nutzer>/<repo>/upload/main` hochladen. Der Workflow erledigt den Rest (ca. 2–3 Minuten).

## Lokal testen

```bash
npm install
npm run dev            # Entwicklungsserver auf http://localhost:3000
npm run build          # statischer Export nach out/
```

Den Export genau wie auf GitHub Pages (Unterpfad `/Makro`) prüfen:
```bash
BASE_PATH=/Makro npm run build
mkdir -p /tmp/site && ln -sfn "$PWD/out" /tmp/site/Makro
python3 -m http.server 8080 --directory /tmp/site   # → http://localhost:8080/Makro/
```

## Hinweise

- **Lernstand:** liegt nur im jeweiligen Browser. Über das Profil-Menü (Kreis oben rechts) lässt er sich als Datei sichern und auf einem anderen Gerät wieder laden. Browserdaten löschen = Lernstand weg.
- **Eigene Domain:** *Settings → Pages → Custom domain*. Dann `BASE_PATH` im Workflow auf `""` setzen.
- **Andere Plattformen:** Der Ordner `out/` läuft auf jedem statischen Hosting (Netlify, Cloudflare Pages, Vercel, ein beliebiger Webserver).

## Checkliste bei Problemen

| Symptom | Ursache / Lösung |
|---|---|
| Unter der Adresse erscheint nur die README | *Settings → Pages → Source* steht noch auf „Deploy from a branch“ → auf **GitHub Actions** umstellen und Workflow erneut starten |
| Seite ohne Design, Skripte laden nicht (404 auf `/_next/…`) | `BASE_PATH` passt nicht zum Repository-Namen (Groß-/Kleinschreibung beachten) |
| Workflow schlägt bei „Bauen“ fehl | Log im Actions-Tab öffnen; lokal `npm run typecheck` und `npm run build` ausführen |
| Zip wurde nicht entpackt | Die Dateien liegen in der Zip in einem Unterordner – Zip aus dem *Inhalt* des Projektordners erstellen |
