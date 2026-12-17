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

## V7.0.0 Oberfläche

Überschrift: LE Pokerstars V7.0.0, mit kleinem Hinweis „copyright by MaJo“. Während ein Timer läuft, bleibt auf allen Bereichen ein kleiner Timer am Rand sichtbar. Antippen öffnet die vollständige Timeransicht; von dort führt „Startseite“ wieder zurück.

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

## V7.0.0 Erweiterungen

Neu sind Live-Spielerstatus mit Durchschnittsstack, automatische Turnierphasen, dreifaches helles Blinken beim Blindwechsel, Push/Fold-Lernmodus, ICM-Lernmodus, gespeicherte Hände und Trainingsstatistik nach Kategorien.

## V7.0.0 Qualitätsausbau

Neu sind Range-Matrix, Schwierigkeitsgrade, SPR-Rechner, Gegnerprofile, Blind-Steal-/Defense-Trainer, Schritt-für-Schritt-Hand-Replayer und ein kopierbarer Session-/Turnierbericht. Der Kopfbereich zeigt den Produktnamen und die Version getrennt; Copyright steht nur noch unten.

## V7.0.0
Spielerzahl und Endzeit sind zwischen Punkt 1 und 2 bidirektional synchronisiert. Der Live-Status übernimmt die Start-Spielerzahl. Gesamtchips werden aus dem in Punkt 1 berechneten Startstack multipliziert mit Starts inklusive erwarteter Rebuys abgeleitet.

## V7.0.0
Der Timer ist in der Oberfläche für jeden Nutzer bearbeitbar; es gibt keine Organisator-/Administrator-Sperre für Spielerzahl, Endzeit, Startlevel oder Timeraktionen.

## V7.0.0
Im Stackrechner wird der Gesamtwert des Startstacks pro Spieler zusätzlich deutlich als „Jeder Spieler erhält insgesamt“ ausgegeben.

## V7.0.0 Terminfindung

Punkt 5 bietet eine Freitags-Terminplanung mit Uhrzeit, optionalem Platzlimit, Namensbuchung, Teilnehmerzähler und Löschfunktionen. Buchungen werden in der ZIP-Version lokal im Browser gespeichert; echte geräteübergreifende Synchronisierung benötigt einen gemeinsamen Onlinedatenspeicher.

## V7.0.0 Terminfindung Plus

Vor der eigentlichen Terminplanung können Privatpersonen für kommende Freitage mit Namen „Ich kann“-Stimmen abgeben. Die Freitage mit den meisten Stimmen werden hervorgehoben. Fest geplante Pokerabende haben einen Lebenszyklus von „In Planung“ über „Tisch bestellt“ und „Termin bestätigt“ bis „Abgeschlossen“, inklusive Reservierungsnotiz, Teilnehmerliste und Sieger/2./3. Platz.

## V7.0.0 Startseiten-Terminstatus

Auf der Startseite erscheint der nächste künftige Termin, wenn er „In Planung“, „Tisch bestellt“ oder „Termin bestätigt“ ist. Bei „Tisch bestellt“ wird zusätzlich die editierbare Zahl der reservierten Tischplätze angezeigt. Die maximale Teilnehmerzahl ist fest auf 13 begrenzt.

## V7.0.0 gemeinsamer Onlinespeicher

Terminabstimmung, Buchungen, Status, Tischplätze und Platzierungen werden über eine gemeinsame Supabase-Tabelle gespeichert und alle fünf Sekunden sowie beim Zurückkehren zur Seite aktualisiert. Vor der Veröffentlichung müssen in online-config.js Projekt-URL, Publishable/Anon-Key und eine private Room-ID eingetragen sowie online-store.sql einmal im Supabase SQL Editor ausgeführt werden. Ohne diese Einrichtung zeigt Punkt 5 einen klaren Konfigurationshinweis und speichert nicht mehr nur lokal.

## V7.0.0 Kalenderansicht

Die Terminabstimmung zeigt nun einen echten Kalender über die nächsten acht Wochen. Nach Eingabe des Namens lassen sich ausschließlich die enthaltenen Freitage markieren; jede Stimme erhöht den sichtbaren Zähler. Die Standardzeit ist 17:00 Uhr. Die Bezeichnung wird automatisch als Monat/Jahr gebildet, beispielsweise 1/27 für einen Termin im Januar 2027.

## V7.0.0 Teilnehmerzahl

In der Terminfindung steht die Teilnehmerzahl standardmäßig auf 8 und kann bis maximal 15 eingestellt werden. Ein zusätzlicher Hinweis auf die Maximalgrenze wird in der Oberfläche nicht angezeigt.

## V7.0.0 Kalender-Freischaltung

Nach der Namenseingabe wird der Kalender erst über „Kalender freischalten“ aktiviert. Enter im Namensfeld funktioniert ebenfalls. Wird der Name nachträglich geändert, wird der Kalender wieder gesperrt, bis erneut freigeschaltet wird.

## V7.0.0 kompakte Historie

Die Historie zeigt nur noch die drei zuletzt abgeschlossenen Pokerabende. Pro Eintrag werden Datum/Bezeichnung und ausschließlich Sieger, 2. Platz sowie 3. Platz angezeigt; wenn kein 3. Platz eingetragen wurde, erscheinen nur die ersten zwei Plätze. Laufende und geplante Termine behalten ihre Bearbeitungsfelder.

## V7.0.0 Kalender nach Freischaltung

Der Acht-Wochen-Kalender ist zunächst vollständig ausgeblendet. Erst nach Name + „Kalender freischalten“ wird er eingeblendet und automatisch in den sichtbaren Bereich gescrollt. Die dort markierten Freitage und Stimmen bleiben über den bereits eingerichteten Onlinespeicher für alle Geräte gemeinsam sichtbar.

## V7.0.0 Zum Kalender

Der Button heißt jetzt „Zum Kalender“. Nach dem Klick wird der Kalender direkt unter dem Namensbereich eingeblendet, ohne automatischen Sprung auf der Seite.

## V7.0.0 Kalender-Sichtbarkeit

Die Kalenderanzeige wird nun redundant über hidden-Attribut und eine eigene Sichtbarkeitsklasse gesteuert. Dadurch erscheint der Kalender nach „Zum Kalender“ zuverlässig direkt unter dem Namensbereich. Ein sichtbarer Hinweis erscheint, falls die Kalendertage wider Erwarten nicht gerendert werden.

## V7.0.0 Kalender immer sichtbar

Der Acht-Wochen-Kalender ist unter Punkt 5 jetzt bereits beim Öffnen sichtbar. Ohne freigeschalteten Namen sind die Freitage nur lesbar und noch nicht anklickbar. Nach Name + „Zum Kalender“ werden die Freitage für die Abstimmung aktiviert; die gemeinsamen Online-Stimmen bleiben sichtbar.

## V7.0.0 nächste 8 Freitage

Der Monatskalender wurde entfernt. Punkt 5 zeigt stattdessen direkt die nächsten acht Freitage als übersichtliche Liste. Nach Namenseingabe und Freischaltung kann eine Person beliebig viele Freitage mit dem eigenen Namen markieren. Pro Freitag werden die Namen aller Stimmen und der Gesamtzähler gemeinsam aus dem Onlinespeicher angezeigt.

## V7.0.0 Termin auswählen und Startseiten-Laufschrift

Beim Festlegen wird einer der nächsten acht Freitage aus einer Auswahlliste gewählt. Der Startstatus ist direkt „In Planung“ oder „Tisch bestellt“. Bei Tischbestellung kann die reservierte Personenzahl angegeben werden. Der gespeicherte Termin erscheint auf der Startseite in einem animierten Laufband; bei reduzierter Bewegung wird der Text statisch dargestellt.

## V7.0.0 Punkt 5 neu strukturiert

Punkt 5 ist jetzt in drei Schritte gegliedert: ① Termin abstimmen, ② Nächster Pokerabend, ③ Letzte Ergebnisse. Abstimmungsstimmen „Ich könnte“ bleiben getrennt von festen Zusagen „Ich bin dabei“. Jeder der acht Freitage kann direkt als Termin geplant werden. Statusstufen sind farblich/symbolisch unterschieden. Der Startseiten-Ticker zeigt Bezeichnung, Datum/Uhrzeit, Status, Tischplätze und feste Zusagen. Abgeschlossene Termine erscheinen automatisch nur noch kompakt in den letzten Ergebnissen.

## V7.0.0 Abstimmung grundlegend repariert

Die zusätzliche Freischaltlogik wurde vollständig entfernt. Der eingegebene Name wird bei jedem Klick direkt aus dem Namensfeld gelesen. „✓ Ich könnte“ fügt die Online-Stimme hinzu; „Meine Stimme entfernen“ entfernt sie wieder. Ohne Namen setzt die Seite den Fokus ins Namensfeld und zeigt einen klaren Hinweis. Dadurch gibt es keinen getrennten Sperrstatus mehr, der die Abstimmungsbuttons blockieren kann.

## V7.0.0 Initialisierungsfehler behoben

Die leeren Freitagslisten entstanden, weil die Oberfläche bereits auf den Online-Zwischenspeicher zugriff, bevor dessen Variablen initialisiert waren. Die komplette Punkt-5-Oberfläche wird jetzt erst nach DOMContentLoaded gestartet. Dadurch werden die acht Freitage und die Auswahlliste zuverlässig aufgebaut; anschließend werden die Online-Daten nachgeladen.

## V7.0.0 Punkt 5 komplett neu und unabhängig

Punkt 5 wurde als eigenes, unabhängiges Modul point5-simple.js neu erstellt. Die acht Freitage werden sofort lokal aufgebaut und benötigen für die Anzeige keine erfolgreiche Onlineverbindung. Danach lädt das Modul Stimmen und Termine aus Supabase. Abstimmen, Termin speichern, feste Zusagen und die letzten Ergebnisse verwenden keine Funktionen aus dem bisherigen app.js mehr.

## V7.0.0 Ergebnisse nachtragen

Bei jedem gespeicherten Pokerabend können unter „Ergebnis / Plätze eintragen“ Platz 1, Platz 2 und optional Platz 3 erfasst werden. Beim Speichern wird der Termin abgeschlossen und in die letzten Ergebnisse verschoben. Zusätzlich können vergangene Turniere mit Datum nachträglich direkt unter „Letzte Ergebnisse“ erfasst werden.

## V7.0.0 Startseitenanzeige

Die Laufschrift zeigt bei geplanten Terminen keine Bruchdarstellung mehr. Statt „0/8 dabei“ wird nur die tatsächlich eingetragene Zahl angezeigt, beispielsweise „1 Person kann dabei sein“ oder „4 Personen können dabei sein“.

## V7.0.0 automatische Abstimmungsphase und erweiterte Laufschrift

Sobald ein zukünftiger Pokerabend festgelegt ist, wird die Terminabstimmung geschlossen. Ab dem Kalendertag des Turniers öffnet sie automatisch wieder für den nächsten Termin. Die Laufschrift zeigt Namen, Zusagen, Tischgröße und Countdown. Ohne festgelegten Termin zeigt sie den Abstimmungsfavoriten; wenn keine Abstimmung läuft, kann stattdessen das letzte Turnierergebnis erscheinen.

## V7.0.0 Bereits eingetragene Person auswählen

In der Terminfindung gibt es jetzt zusätzlich „Schon eingetragen?“. Dort werden alle Namen angeboten, die bereits mindestens eine Stimme in der Terminfindung abgegeben haben. Nach Auswahl wird der Name übernommen und die bisherigen Markierungen dieser Person werden hervorgehoben; die Person kann anschließend Freitage hinzufügen oder eigene Markierungen entfernen.

## V7.0.0 Startseite neu geordnet

Die Terminfindung ist auf der Startseite kein Punkt 5 mehr. Sie steht als eigener, grafisch hervorgehobener Hauptpunkt oberhalb der vier Werkzeugbereiche. Darunter bleiben Stackgrößen-Rechner, Blind-Timer, Texas-Hold’em-Hilfen und Pokertrainer als Punkte 1 bis 4 bestehen.

## V7.0.0 Abstimmung wird zur vorläufigen Teilnahme

Wird aus einem abgestimmten Freitag ein Termin „In Planung“ oder „Tisch bestellt“, werden alle Namen, die für genau diesen Freitag „Ich könnte“ gewählt haben, automatisch als Teilnehmer des Termins übernommen. Im Terminbereich kann jeder Name anschließend über „Dabei / doch nicht“ die eigene Teilnahme wieder hinzufügen oder entfernen.

## V7.0.0 Namensbearbeitung und MaJo-Abbruchrecht

Die Auswahl „Schon eingetragen?“ wurde entfernt. Ein Nutzer gibt nur noch den eigenen Namen in „Dein Name“ ein; bestehende Stimmen dieses Namens werden automatisch erkannt und können direkt hinzugefügt oder entfernt werden. Wird exakt „MaJo“ als Name eingegeben, erscheint bei aktiven Terminen im Status „In Planung“ oder „Tisch bestellt“ zusätzlich „Termin abbrechen“. Vor dem Löschen erscheint eine Sicherheitsabfrage.

## V7.0.0 offene Abstimmung und Gleichstand in der Laufschrift

Die Terminabstimmung bleibt nun auch dann geöffnet, wenn bereits ein Termin „In Planung“ oder „Tisch bestellt“ ist. Stimmen können weiterhin hinzugefügt oder entfernt werden. Bei Gleichstand werden in der Startseiten-Laufschrift alle Freitage mit der höchsten Stimmenzahl angezeigt. Bei einem aktiven Termin zeigt die Laufschrift zusätzlich die aktuellen Abstimmungsfavoriten.

## V7.0.0 Terminfindung vereinfacht

Der Ablauf ist nun sichtbar in „1. Namen eingeben“ und „2. passende Freitage anklicken“ gegliedert. Auswahlknöpfe heißen eindeutig „Ich kann“ beziehungsweise „Eingetragen · wieder entfernen“. Teilnehmer werden ausschließlich aus den Stimmen des festgelegten Freitags abgeleitet; die doppelte Anmeldung beim Pokerabend wurde entfernt. Beste Termine werden gemeinsam zusammengefasst. Die Terminverwaltung erscheint nur bei Eingabe von „MaJo“, während normale Teilnehmer nur abstimmen und ihre eigene Teilnahme ändern.

## V7.0.0 Personenzahl bei Tisch bestellt ändern

MaJo kann bei einem bereits aktiven Termin die Tischplätze beziehungsweise Personenzahl weiterhin ändern, auch wenn der Status bereits „Tisch bestellt“ ist. Die neue Zahl wird gespeichert und anschließend auch für die Anzeige des bestellten Tisches verwendet.

## V7.0.0 Laufschrift bei festgelegtem Termin

Sobald ein aktiver Termin den Status „In Planung“ oder „Tisch bestellt“ hat, zeigt die Startseiten-Laufschrift keine Abstimmungsfavoriten mehr. Die Abstimmung selbst bleibt weiterhin geöffnet und kann verändert werden. Gibt es keinen aktiven Termin, können die aktuellen Abstimmungsfavoriten weiterhin in der Laufschrift erscheinen.

## V7.0.0 Alte Stimmen automatisch entfernen

Beim Laden werden Stimmen mit einem Datum vor heute automatisch aus der Abstimmung entfernt und im Onlinespeicher aktualisiert. Stimmen vom heutigen Turniertag bleiben bis zum Tagesende bestehen; ab dem folgenden Tag werden sie beim nächsten Laden automatisch bereinigt.

## V7.0.0 WhatsApp-Anbindung

In der MaJo-Verwaltung gibt es bei aktiven Terminen den Button „Status über WhatsApp teilen“. Er erstellt aus dem aktuellen Terminstatus eine Nachricht mit Status, Datum, Uhrzeit, Tisch-/Personenzahl und Teilnehmern und öffnet WhatsApp über den offiziellen Click-to-Chat-Mechanismus mit vorausgefülltem Text. Die gewünschte WhatsApp-Gruppe wird anschließend in WhatsApp ausgewählt; das tatsächliche Senden bleibt eine bewusste Nutzeraktion.

## V7.0.1 Timer auf dem Handy

Der Blind-Timer wurde für Smartphones überarbeitet: größere und zuverlässig antippbare Bedienelemente, explizite Button-Typen, Touch-Unterstützung für den Start, robustere Auswertung der mobilen Datums-/Zeiteingabe sowie eine deutlich größere, nicht umbrechende Timeranzeige. Die kompakte Timerleiste nutzt auf schmalen Displays die verfügbare Breite.

## V7.0.2 iPhone-Timer

Abgelaufene Timerstände werden beim Öffnen automatisch entfernt und nicht mehr als „Ende 00:00“ eingeblendet. Der Mini-Timer erscheint nur während eines laufenden Timers, sitzt oberhalb der Safari-Bedienleiste und öffnet zuverlässig die vollständige Timerseite. Startschaltfläche, Endzeiteingabe und laufende Zeit wurden für die iPhone-Bedienung vergrößert.

## V7.0.3 iPhone-Timer beenden

Der Beenden-Button reagiert jetzt auch auf direkte Touch-/Pointer-Eingaben. Nach Bestätigung werden Zeitintervall, URL-Timerdaten, große Timeranzeige, Blindplan und Mini-Timer sofort entfernt. Der gespeicherte Stand bleibt für eine spätere Fortsetzung erhalten.

## V7.1.0 Timer-Neuaufbau

Der Blind-Timer wurde vollständig neu aufgebaut. Start, Beenden und Fortsetzen verwenden wieder einfache einzelne Klick-Ereignisse. Die Funktionen Endzeit, Blindplan, Mini-Timer, Spielerzahl, gespeicherter Stand und maximale Blinds bleiben erhalten.


### V7.2.0 gemeinsamer Live-Timer
Der Blind-Timer wird über den vorhandenen Supabase-Onlinespeicher synchronisiert. Start ist nur ohne aktiven Timer möglich. Pause, Levelsprünge und Beenden erfordern eine Bestätigung. Der Live-Stand erscheint auf allen Geräten und auf der Startseite. Blindwechsel werden dreimal hell angezeigt, ohne Ton. Vor dem Upload muss bei bestehenden Installationen der Migrationsbefehl aus `online-store.sql` einmal im Supabase SQL Editor ausgeführt werden.


### V7.2.1 Qualitätsprüfung
Doppelte ältere Termin- und Online-Logik wurde aus `app.js` entfernt, damit ausschließlich `point5-simple.js` die Terminfindung steuert. Die doppelte Blindwechsel-Benachrichtigung wurde entfernt. Der Sekunden-Takt bleibt nun auch dann aktiv, wenn ein anderer Teilnehmer den gemeinsamen Timer später startet. Dekografiken wurden für eine schnellere Handyansicht verkleinert und optimiert.


### V7.2.2 WhatsApp & Startseite
WhatsApp-Statusmeldungen enthalten nun zusätzlich den direkten Link zur veröffentlichten Webseite. Der zentrale Startseitenbereich heißt jetzt kürzer „Pokerabend-Planung“.


### V7.3.0 Marken- und Designupdate
Das neue LE-Pokerstars-Logo ist zentral in den Kopfbereich integriert. Titel und Versionsanzeige wurden als ruhige Markenleiste neu gestaltet. Grau, Anthrazit, Silber und mattes Grün bestimmen das Erscheinungsbild. Karten- und Chipdekoration bleiben erhalten, treten aber hinter Logo und Bedienung zurück. Das Logo wird außerdem als Browser- und Apple-Touch-Icon verwendet.

### V7.3.1 Spielerzahl-Eingabe
Die Spielerzahl in Punkt 1 und 2 wird erst nach abgeschlossener Eingabe geprüft. Während des Tippens sind leere Zwischenwerte erlaubt. Bei ungültigen Zahlen wird der zuletzt gültige Wert wiederhergestellt.

V7.3.2: Spielerzahl nur in Punkt 1 editierbar; Punkt 2 zeigt sie an. Kleine LE-Logos als dezente Markenakzente über Karten und Chips.

### V7.3.3 Dealer-Auslosung
In Punkt 1 kann der erste Dealer zufällig aus den zentral eingestellten 2 bis 15 Spielern ausgelost werden. Das Ergebnis bleibt beim Seitenwechsel und nach erneutem Öffnen im selben Browser gespeichert. Eine erneute Auslosung erfordert eine Bestätigung.
