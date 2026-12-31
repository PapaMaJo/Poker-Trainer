# LE Pokerstars | Pokerabend Manager

Version 7.4.0 · private Webseite für Pokerabende (HTML, CSS, JavaScript auf GitHub Pages, Supabase als gemeinsamer Onlinespeicher).

## Bereiche

- **Pokerabend-Planung:** acht kommende Freitage, Abstimmung, Terminstatus, Teilnehmer, Ergebnisse, WhatsApp-Status.
- **1. Stackgrößen-Rechner:** zentrale Spielerzahl (2 bis 15), Rebuys, Startstacks, Blindplan, Preisgeld, Dealer-Auslosung.
- **2. Gemeinsamer Blind-Timer:** Start, Pause, Raucher- und Pullerpause, geplante Pausen, Levelwechsel, Verlängerung und Live-Turnierstatus für alle Geräte.
- **3. Hilfen & Tipps:** Begriffe, Handwertungen, Tisch-Slang.
- **4. Pokertrainer:** Analyse, Push/Fold, ICM, Ranges, SPR, Hand-Replayer, Bericht.

## Wo liegen die Daten?

| Speicher | Inhalt |
|---|---|
| Supabase, Tabelle `le_poker_state` | Stimmen, Termine, Ergebnisse, Timer; bei laufendem Timer auch Spielerzahl, aktive Spieler und Rebuys |
| Nur im jeweiligen Browser | Planwerte und Live-Status ohne laufenden Timer, Dealer-Auslosung, gespeicherte Hände, Trainingsstatistik |

Jede Online-Änderung wird auf den neuesten Stand angewendet und nur gespeichert, wenn inzwischen niemand anders gespeichert hat (Vergleich über `updated_at`). Sonst wird sie automatisch wiederholt.

## Dateien

`index.html`, `style.css`, `app.js` (Rechner, Timer, Live-Status, Trainer), `point5-simple.js` (Pokerabend-Planung), `ranges.json`, `online-config.js` (Zugang), `online-store.sql` (Tabelle), drei PNG-Grafiken.

## Aktualisieren

1. Dateien aus dem Paket ins GitHub-Repository hochladen und vorhandene ersetzen.
2. Die vorhandene `online-config.js` **nicht** ersetzen oder löschen. Sie fehlt im Paket absichtlich.
3. Seite auf allen Geräten neu laden und prüfen, ob „Version 7.4.0“ angezeigt wird.

## Neu einrichten

1. `online-store.sql` einmal im Supabase SQL Editor ausführen.
2. `online-config.BEISPIEL.js` als `online-config.js` kopieren und Projekt-URL, Publishable/Anon-Key und Raum-ID eintragen. Niemals den `service_role`-Schlüssel verwenden.

## Bekannte Grenzen

- Trainer-PIN und der Name „MaJo“ sind nur einfache Sichtsperren, kein echter Zugriffsschutz.
- Die Regeln in `online-store.sql` erlauben jedem mit dem öffentlichen Schlüssel Lesen und Ändern.
- Der Turnierplan in Punkt 1 ist eine Vorschau ab dem aktuellen Zeitpunkt. Verbindlich ist der Blindplan des laufenden Timers in Punkt 2.
- Die Trainerempfehlungen sind vereinfachte Lernhilfen.

Änderungen stehen in `LE-Pokerstars-V7-Versionshistorie.txt`.
