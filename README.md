# LE Pokerstars | Pokerabend Manager

Version 7.13.0 · private Webseite für Pokerabende (HTML, CSS, JavaScript auf GitHub Pages, Supabase als gemeinsamer Onlinespeicher).

## Bereiche

- **Pokerabend-Planung:** acht kommende Freitage und am Spieltag der heutige Abend, Abstimmung, Terminstatus, Teilnehmer, Ergebnisse, Status und Siegermeldung über WhatsApp, Turnierbericht, Sicherung der Daten als Datei (Bereich „MaJo-Verwaltung“).
- **1. Stackgrößen-Rechner:** zentrale Spielerzahl (2 bis 15), Rebuys, Startstacks, Blindplan, Preisgeld, gemeinsame Spielerliste, Dealer-Auslosung mit Namen, Bestand des Chipkoffers.
- **2. Gemeinsamer Blind-Timer:** Start, Pause, Raucher- und Pullerpause, geplante Pausen, Levelwechsel, Verlängerung, Gong und Live-Turnierstatus für alle Geräte.
- **3. Hilfen & Tipps:** Fachbegriffe, Tipps für Anfänger, Handwertungen, Tisch-Slang.
- **4. Pokertrainer:** Hand prüfen, Üben, Starthände, Rechner (Push/Fold, Blinds, SPR, ICM), gespeicherte Hände mit Replayer.

## Wo liegen die Daten?

| Speicher | Inhalt |
|---|---|
| Supabase, Tabelle `le_poker_state` | Stimmen, Termine, Ergebnisse, Timer, Spielerliste mit Ausgeschiedenen, Dealer-Auslosung, geänderter Chipbestand; bei laufendem Timer auch Spielerzahl, aktive Spieler und Rebuys |
| Nur im jeweiligen Browser | Eigener Name, Planwerte und Live-Status ohne laufenden Timer und ohne Spielerliste, gespeicherte Hände, Trainingsstatistik |

Jede Online-Änderung wird auf den neuesten Stand angewendet und nur gespeichert, wenn inzwischen niemand anders gespeichert hat (Vergleich über `updated_at`). Sonst wird sie automatisch wiederholt.

## Wie entsteht der Startstack?

Ziel sind rund 24 Millionen Chips im Spiel, also etwa 24 Big Blinds im höchsten Level (500.000 / 1.000.000). Geteilt durch die Spielerzahl ergibt das einen runden Startstack (höchstens 5 Millionen). Die Stückelung bleibt möglichst nah an 10 × 1.000, 8 × 5.000, 5 × 10.000, 8 × 25.000, 12 × 100.000, 2 × 250.000 und 2 × 500.000. Höchstens 80 % jeder Farbe werden ausgegeben. Rebuys bekommen denselben Stack.

## Dateien

`index.html`, `style.css`, `app.js` (Rechner, Timer, Live-Status, Trainer), `point5-simple.js` (Pokerabend-Planung), `ranges.json`, `version.json` (Versionsnummer für die automatische Aktualisierung; muss zu `APP_VERSION` in `app.js` passen), `zugang.js` (Abfrage des Gruppenpassworts), `online-config.js` (Zugang), `online-store.sql` (Tabelle), `passwortschutz.sql` und `passwort-geraete.sql` (Passwortprüfung in der Datenbank), drei PNG-Grafiken. `le-pokerstars-logo-ALT.png` ist das frühere Logo als Reserve und wird nicht benutzt.

## Aktualisieren

1. Dateien aus dem Paket ins GitHub-Repository hochladen und vorhandene ersetzen.
2. Die vorhandene `online-config.js` **nicht** ersetzen oder löschen. Sie fehlt im Paket absichtlich.
3. Seite auf allen Geräten neu laden und prüfen, ob „Version 7.13.0“ angezeigt wird.

## Neu einrichten

1. `online-store.sql` danach `passwortschutz.sql` und `passwort-geraete.sql` einmal im Supabase SQL Editor ausführen.
2. `online-config.BEISPIEL.js` als `online-config.js` kopieren und Projekt-URL, Publishable/Anon-Key und Raum-ID eintragen. Niemals den `service_role`-Schlüssel verwenden.

## Gruppenpasswort

Geprüft wird in der Datenbank, nicht nur auf der Seite. Setzen, ändern und ausschalten geht in der Planung als MaJo über „🔑 Gruppenpasswort festlegen“, aber nur auf einem Gerät, das mit einem Einrichtungslink angemeldet wurde.

Neuer Einrichtungslink (48 Stunden gültig): im Supabase SQL Editor `select '#einrichten=' || private.poker_einrichtung();` ausführen und das Ergebnis an die Webadresse anhängen.

Das Passwort niemals in dieses öffentliche Repository schreiben.

## Bekannte Grenzen

- „Bildschirm anlassen“ braucht einen aktuellen Browser (iPhone ab iOS 16.4) und kann im Stromsparmodus vom Gerät abgelehnt werden.
- Trainer-PIN und der Name „MaJo“ sind nur einfache Sichtsperren, kein echter Zugriffsschutz.
- Wer das Gruppenpasswort kennt, kann alles lesen und ändern, auch in der MaJo-Verwaltung. Ohne gesetztes Passwort ist die Seite für alle offen.
- Der Turnierplan in Punkt 1 zeigt denselben Blindplan wie der Timer, gerechnet ab dem Moment des Antippens.
- Der Gong klingt nur, wenn die Seite offen und das Handy nicht stumm ist. Nach dem Laden muss einmal auf die Seite getippt werden.
- Supabase pausiert kostenlose Projekte nach etwa einer Woche ohne Nutzung. `.github/workflows/supabase-wach.yml` fragt deshalb zweimal täglich kurz an. GitHub schaltet solche Zeitpläne ab, wenn 60 Tage lang nichts am Repository geändert wurde, und schickt vorher eine E-Mail. Dann im Supabase-Dashboard „Resume project“ wählen; die Daten bleiben erhalten.
- Die Trainerempfehlungen sind vereinfachte Lernhilfen. Alle Teile des Trainers benutzen dieselben Tabellen aus `ranges.json`.

Änderungen stehen in `LE-Pokerstars-V7-Versionshistorie.txt`.
