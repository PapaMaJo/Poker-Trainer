# Pokerabend V6

Der gemeinsame Blind-Timer unterstützt jetzt:

- geplante Endzeit
- automatisches Berechnen der Leveldauer
- Start per Schaltfläche
- Beenden nur nach Bestätigung
- Wiederaufnahme des zuletzt gespeicherten Standes
- Wiederherstellung nach versehentlichem Schließen auf demselben Gerät
- späteren Einstieg über den geteilten Timer-Link

Der lokale Wiederherstellungsstand liegt im Browser des jeweiligen Geräts. Ein geteilter Link bleibt zeitbasiert synchron. Da GitHub Pages kein gemeinsames Backend hat, beendet der Organisator einen bereits verteilten Link nicht zentral auf allen fremden Geräten; nach Wiederaufnahme sollte der neue Link erneut geteilt werden.

## Handwertungen

Bereich 3 enthält jetzt bebilderte Kartenbeispiele für alle zehn Handkategorien von Royal Flush bis High Card. Die Karten werden direkt mit HTML/CSS dargestellt, daher sind keine zusätzlichen Bilddateien nötig.

## Timer Blindplan

Nach dem Start wird der komplette Zeitplan bis zur geplanten Endzeit angezeigt. Jede Zeile zeigt Level, Uhrzeit und Small Blind/Big Blind. Das aktuelle Level wird hervorgehoben. Im Timer steigt der Big Blind nie über 1.000.000.

## V6.3.3 Oberfläche

Überschrift: LE Pokerstars V6.3.3, mit kleinem Hinweis „copyright by MaJo“. Während ein Timer läuft, bleibt auf allen Bereichen ein kleiner Timer am Rand sichtbar. Antippen öffnet die vollständige Timeransicht; von dort führt „Startseite“ wieder zurück.

Poker-Spitznamen wurden unter den Fachbegriffen ergänzt.

Die voreingestellte geplante Endzeit im Blind-Timer ist 23:00 Uhr. Falls 23:00 Uhr bereits vorbei ist, wird 23:00 Uhr des folgenden Tages verwendet.

Die Rubrik Kuriose Pokernamen & Tisch-Slang befindet sich jetzt ausschließlich in Bereich 3: Texas Hold’em NL – Hilfen & Tipps.

Der Timer plant den höchsten Blind 500.000 / 1.000.000 so, dass er spätestens 30 Minuten vor der geplanten Endzeit beginnt und bis zum Ende aktiv bleibt.

## Synchronisierung Punkt 1 / Punkt 2

Punkt 1 verwendet jetzt eine geplante Endzeit statt einer Spieldauer. Die Endzeit wird mit dem Blind-Timer in Punkt 2 synchronisiert. Wenn bereits ein Timerzustand vorhanden ist, gilt dessen Endzeit als maßgebliche Quelle. Der Turnierplan berechnet seine Dauer aus der aktuellen Uhrzeit bis zu dieser Endzeit. Kuriose Pokernamen & Tisch-Slang steht ganz unten in Punkt 3.

Auch Punkt 1 (Turnierplaner) ist auf maximal Small Blind 500.000 / Big Blind 1.000.000 begrenzt. Höhere Blindstufen werden dort nicht mehr geplant.

Punkt 1 plant wie Punkt 2 die maximale Blindstufe 500.000 / 1.000.000 mindestens 30 Minuten vor der geplanten Endzeit ein.

## Spielerzahl synchron

Die in Punkt 1 eingegebene Spielerzahl (2–15) wird automatisch in Punkt 2 übernommen. Sie wird im Timerzustand mitgespeichert und bei der Blindplanung berücksichtigt. Existiert bereits ein gespeicherter/laufender Timer, gilt dessen Spielerzahl als maßgeblicher Wert und wird zurück nach Punkt 1 synchronisiert.

Wenn Rebuy in Punkt 1 auf Nein steht, ist die Vorauswahl für erwartete Rebuys 0 und wird beim Umschalten auf Nein wieder auf 0 gesetzt.

PIN-Bereich: PIN anzeigen, grüne Entsperrt-Bestätigung und erneute Sperre beim Zurückkehren zur Startseite.

## Erweiterter Pokertrainer

Ergänzt wurden Pot-Odds- und Call-Rechner, Stacktiefen-Erklärung, genauere Gegneraktionen, Bet-Sizing-Orientierung, ausführliche Begriffserklärungen und ein zufälliger Entscheidungs-Trainingsmodus mit Fold/Call/Raise und Feedback.

## Dezentes Pokerdesign

Die großflächige Casino-Hintergrundversion wurde verworfen. Das Farbschema ist jetzt grau mit grünen Akzenten. Oben rechts liegen dezent drei Pokerkarten. Unten links liegen dekorative LE-Pokerstars-Chips mit Beispielwerten aus dem Chipkoffer: 1.000, 25.000, 100.000 und 1.000.000.

## Kontrast- und Grafikpass

Die Schriftfarbe der Oberfläche ist jetzt durchgängig weiß. Grün wird als matter Flächen-, Rahmen- und Akzentton verwendet. Die unteren linken Chips sind keine CSS-Kreise mehr, sondern eine realistische Stapelgrafik mit LE-Pokerstars-Aufdruck und den Beispielwerten 1.000, 25.000, 100.000 und 1.000.000.

## V6.3.3 Erweiterungen

Neu sind Live-Spielerstatus mit Durchschnittsstack, automatische Turnierphasen, dreifaches helles Blinken beim Blindwechsel, Push/Fold-Lernmodus, ICM-Lernmodus, gespeicherte Hände und Trainingsstatistik nach Kategorien.

## V6.3.3 Qualitätsausbau

Neu sind Range-Matrix, Schwierigkeitsgrade, SPR-Rechner, Gegnerprofile, Blind-Steal-/Defense-Trainer, Schritt-für-Schritt-Hand-Replayer und ein kopierbarer Session-/Turnierbericht. Der Kopfbereich zeigt den Produktnamen und die Version getrennt; Copyright steht nur noch unten.

## V6.3.3
Spielerzahl und Endzeit sind zwischen Punkt 1 und 2 bidirektional synchronisiert. Der Live-Status übernimmt die Start-Spielerzahl. Gesamtchips werden aus dem in Punkt 1 berechneten Startstack multipliziert mit Starts inklusive erwarteter Rebuys abgeleitet.

## V6.3.3
Der Timer ist in der Oberfläche für jeden Nutzer bearbeitbar; es gibt keine Organisator-/Administrator-Sperre für Spielerzahl, Endzeit, Startlevel oder Timeraktionen.

## V6.3.3
Im Stackrechner wird der Gesamtwert des Startstacks pro Spieler zusätzlich deutlich als „Jeder Spieler erhält insgesamt“ ausgegeben.
