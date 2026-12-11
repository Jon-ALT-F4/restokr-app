# Restokr – Handy-App

Restokr als installierbare Web-App (PWA): Vorrat, Ablaufwarnungen, Einkaufsliste,
Rezeptvorschläge, Live-Barcode-Scan und Produktsuche bei Open Food Facts.

## Installieren (GitHub Pages)

1. Auf GitHub ein neues Repository anlegen, z. B. `restokr-app` (öffentlich).
2. Alle Dateien aus diesem Ordner hochladen (Add file → Upload files).
3. Settings → Pages → Source: «Deploy from a branch», Branch `main`, Ordner `/ (root)` → Save.
4. Nach ca. 1 Minute läuft die App unter `https://<dein-name>.github.io/restokr-app/`.
5. Auf dem Handy öffnen:
   - Android (Chrome): Menü → «App installieren»
   - iPhone (Safari): Teilen → «Zum Home-Bildschirm»

Die Kamera funktioniert nur über HTTPS. GitHub Pages liefert das automatisch.

## Sicherheit und Datenschutz

- Daten bleiben auf dem Handy (localStorage). Es gibt keinen Server, kein Konto, kein Tracking.
- Content Security Policy: Skripte nur aus der App selbst und genau eine gepinnte Datei
  (ZXing 0.21.3 von jsDelivr, nur fürs iPhone nötig). Netzwerkzugriffe nur zu
  `world.openfoodfacts.org`. Keine Inline-Skripte, keine Formulare nach aussen.
- Keine Google Fonts und keine anderen Drittanbieter.
- Alle Texte aus Open Food Facts und aus dem Speicher werden escaped (kein XSS).
  Gespeicherte Daten werden beim Start geprüft und bereinigt.
- Barcodes werden lokal mit der Prüfziffer kontrolliert, bevor eine Anfrage rausgeht.
  Höchstens 15 Abfragen pro Minute (Suche: 10), ohne Cookies und ohne Referrer.
- Die Kamera läuft nur nach Tippen auf «Kamera starten» und wird beim Tabwechsel oder
  wenn die App in den Hintergrund geht sofort gestoppt.
- Der Service Worker cacht nur die eigenen App-Dateien, nie Antworten von Open Food Facts.

Optional noch strenger: ZXing herunterladen und als `zxing.min.js` ins Repo legen,
dann in `app.js` und in der CSP die jsDelivr-Adresse durch `zxing.min.js` ersetzen.

Produktdaten: © Open Food Facts contributors, Lizenz ODbL.
