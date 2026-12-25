# Ohrwurm

Musikquiz für den Fernseher. Ein Song läuft, alle raten am eigenen Handy Titel, Interpret und Jahr. Wer am nächsten dran ist, bekommt die Karte.

App: https://code-eikoff.github.io/hits/

## Einrichtung

Settings → Pages → Source „Deploy from a branch“ → Branch „main“ → Save.

## Spielmodi

In der Lobby über „Spielmodus“, am Fernseher oder am Handy des Spielleiters. Die Regeln des gewählten Modus stehen in der Lobby auf jedem Handy.

| Modus | Geraten wird | Karte oder Punkte |
|---|---|---|
| Klassisch | Titel, Interpret, Jahr | Die meisten Punkte bei diesem Song bekommen die Karte, bei Gleichstand der schnellere Tipp |
| Jeder kann gewinnen | Titel, Interpret, Jahr | Karte für jeden mit mindestens 2 von 3 Richtigen, Jahr bis 2 daneben |
| Punktejagd | Titel, Interpret, Jahr | Alle Punkte zählen zusammen, 5 extra für den Schnellsten, keine Karten |
| Teams | Titel, Interpret, Jahr | 2 bis 4 Teams, für das Team zählt der Durchschnitt (oder der beste Tipp), das beste Team bekommt die Karte |
| Zeitstrahl | Stelle im eigenen Zeitstrahl | Karte für jeden, der richtig einordnet |
| Blitz | Titel, Interpret | Wie Klassisch, ohne Jahr |
| Alles oder nichts | Titel, Interpret, Jahr | Karte nur, wenn alles stimmt, Jahr bis 1 daneben |
| Manuell | frei wählbar | alle Regeln einzeln einstellbar |

Punkte bei Klassisch: Titel 10, Interpret 10, Jahr 10 und je Jahr daneben 1 weniger. Das Spielende ist in jedem Modus wählbar: Karten (bei Punktejagd Punkte) oder eine feste Zahl Songs. Stehen am Ende mehrere gleich, gewinnen sie gemeinsam. Beim Zeitstrahl beginnt jeder mit einem Song, der nicht als Karte zählt.

Teams: Neue Spieler kommen ins kleinste Team, in der Lobby kann jeder am Handy wechseln. „Teams mischen“ gibt es am Fernseher und beim Spielleiter. Beim Durchschnitt zählt mit 0, wer nicht tippt. Über „Manuell“ lassen sich Teams mit allen anderen Regeln verbinden, etwa mit Punktejagd oder Zeitstrahl.

Modi und Regeln stehen in `regeln.js` in den Listen `MODES` und `RULES`. Die Erklärungen entstehen daraus von selbst.

## Themen

Über 2.100 Songs in 34 Themen, wählbar in der Lobby am Fernseher oder am Handy des Spielleiters. Innerhalb von Musikrichtung und Besonderes kommt alles Gewählte dazu, Jahrzehnt und Sprache grenzen ein: „80er + Rock“ spielt nur Rock aus den 80ern. Weihnachten und Ü18 kommen nur vor, wenn sie gewählt sind.

Neue Themen kommen in `app.js` in die Liste `THEMES`.

## Einstellungen

In der Lobby über „Einstellungen“, am Fernseher oder am Handy des Spielleiters (das erste verbundene Handy). In Klammern der Standard:

- Ratezeit (45 s), Antworten zur Auswahl (4), Countdown vor dem Song (aus)
- Weiter nach der Auflösung (alle bereit), Überspringen (Mehrheit), Tipp ändern (erlaubt)
- Musikvideo zur Auflösung (an), Handy gilt als weg nach (30 s)

Neue Einstellungen kommen in `regeln.js` in die Liste `SETS`. Der Fernseher merkt sich die Auswahl.

## Datenschutz

- Profile (Name, Foto, Statistik) liegen nur auf dem jeweiligen Handy. Das Foto wird dort auf 144 × 144 Pixel verkleinert.
- Handys und Fernseher sprechen über öffentliche MQTT-Vermittler, aber Ende-zu-Ende verschlüsselt (AES-GCM). Der Schlüssel entsteht aus dem Code auf dem Fernseher, der täglich wechselt.
- Der Fernseher vergisst Fotos und Spielstand nach drei Stunden, sobald wieder ein Spiel geöffnet wird.

## Dateien

- `songs.js`, `songs2.js`: Songliste. Neue Songs als Zeile `Jahr|Interpret|Titel|Merkmale` ganz unten in `songs2.js` ergänzen, die Merkmale stehen oben in `songs.js`.
- `regeln.js`: Spielmodi, Punkte und Einstellungen
- `netz.js`: verschlüsselte Verbindung zwischen Fernseher und Handys
- `app.js`, `index.html`: Fernseher und Handy

Hörproben kommen von der iTunes Search API. Das Musikvideo zur Auflösung sucht `video.php` auf dem eigenen Webspace, der YouTube-Schlüssel steht nie in diesem Repo.
