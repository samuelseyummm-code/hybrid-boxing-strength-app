# HYBRID – Boxen + Maximalkraft

Mobile-First PWA für den hybriden Trainingsplan. Alle Daten bleiben lokal auf dem Gerät (IndexedDB + LocalStorage).

## GitHub Pages aktivieren
1. Im Repository **Settings → Pages** öffnen.
2. Unter *Build and deployment*: **Deploy from a branch**, Branch `main`, Ordner `/ (root)`, **Save**.
3. Nach 1–2 Minuten läuft die App unter `https://<dein-name>.github.io/hybrid-boxing-strength-app/`.

## Auf den Home-Bildschirm
- **iPhone (Safari):** Teilen → *Zum Home-Bildschirm*
- **Android (Chrome):** Menü ⋮ → *App installieren*

Einmal mit Internet öffnen, danach funktioniert die App offline.

## Kalorien
Im Tab **Essen** schreiben oder einsprechen, was du gegessen hast. Häufige Lebensmittel sind fest hinterlegt (auch offline), Unbekanntes wird bei [Open Food Facts](https://openfoodfacts.org) gesucht. Alle Werte sind Schätzungen.

## Daten sichern
Einstellungen → **Daten sichern (JSON)**. Auf iPhone nutzt die installierte App einen eigenen Speicher: erst installieren, dann Daten eintragen.

## Grenzen
- Im Hintergrund oder bei gesperrtem Bildschirm kommt kein Ton. Der Timer läuft trotzdem korrekt weiter.
- Vibration gibt es auf iOS nicht.
- Der ZNS-Wert ist eine grobe Faustregel, keine Messung.

## Updates
Nach Änderungen an Dateien in `sw.js` die Versionsnummer `CACHE` erhöhen.
