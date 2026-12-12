# Restokr – Handy-App

Restokr als installierbare Web-App (PWA): Vorrat, Ablaufwarnungen, Einkaufsliste,
Rezeptvorschläge, Live-Barcode-Scan, Produktsuche bei Open Food Facts und
Kassenzettel-Scan mit geschätztem Ablaufdatum.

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
- Content Security Policy: Skripte nur aus der App selbst (`script-src 'self'`), keine
  Inline-Skripte, keine CDNs. Netzwerkzugriffe nur zu `world.openfoodfacts.org`.
- Bibliotheken liegen im Ordner `vendor/` (ZXing 0.21.3, Tesseract.js 5.1.1 mit
  deutschem Sprachpaket, Lizenzen dabei). Es wird nichts von fremden Servern nachgeladen.
- Kassenzettel werden mit Tesseract direkt auf dem Handy gelesen. Das Foto verlässt
  das Gerät nie und wird nicht gespeichert.
- Keine Google Fonts und keine anderen Drittanbieter.
- Alle Texte aus Open Food Facts und aus dem Speicher werden escaped (kein XSS).
  Gespeicherte Daten werden beim Start geprüft und bereinigt.
- Barcodes werden lokal mit der Prüfziffer kontrolliert, bevor eine Anfrage rausgeht.
  Höchstens 15 Abfragen pro Minute (Suche: 10), ohne Cookies und ohne Referrer.
- Die Kamera läuft nur nach Tippen auf «Kamera starten» und wird beim Tabwechsel oder
  wenn die App in den Hintergrund geht sofort gestoppt.
- Der Service Worker cacht nur die eigenen App-Dateien, nie Antworten von Open Food Facts.

## Kassenzettel

Foto vom Bon machen (flach, gutes Licht, gerade von oben). Restokr erkennt Produktzeilen,
übersetzt typische Abkürzungen (z. B. «M-CL VOLLM» → Vollmilch), schätzt Kategorie,
Einheit und Ablaufdatum (`receipt.js`) und zeigt alles zum Prüfen an. Vorhandene Artikel
mit gleichem Namen und gleicher Einheit werden aufgestockt, das frühere Ablaufdatum bleibt.

Produktdaten: © Open Food Facts contributors, Lizenz ODbL.
