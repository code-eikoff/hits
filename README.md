# Ohrwurm

Musikquiz für den Fernseher. Ein Song läuft, alle raten am eigenen Handy Titel, Interpret und Jahr. Wer am nächsten dran ist, bekommt die Karte.

App: https://code-eikoff.github.io/hits/

## Einrichtung

Settings → Pages → Source „Deploy from a branch“ → Branch „main“ → Save.

## Regeln

- Titel richtig: 10 Punkte. Interpret richtig: 10 Punkte. Jahr genau: 10 Punkte, im Standard je Jahr daneben einer weniger.
- Die meisten Punkte bekommen die Karte. Bei Gleichstand gewinnt der schnellere Tipp.
- Das Spiel startet erst, wenn alle verbundenen Handys „Bereit“ gedrückt haben.

## Themen

Über 2.100 Songs in 34 Themen, wählbar in der Lobby am Fernseher oder am Handy des Spielleiters. Innerhalb von Musikrichtung und Besonderes kommt alles Gewählte dazu, Jahrzehnt und Sprache grenzen ein: „80er + Rock“ spielt nur Rock aus den 80ern. Weihnachten und Ü18 kommen nur vor, wenn sie gewählt sind.

Neue Themen kommen in `app.js` in die Liste `THEMES`.

## Einstellungen

In der Lobby über „Einstellungen“, am Fernseher oder am Handy des Spielleiters (das erste verbundene Handy). In Klammern der Standard:

- Ratezeit (45 s), Karten zum Sieg (10), Antworten zur Auswahl (4)
- Punkte fürs Jahr (bis 9 daneben), Countdown vor dem Song (aus)
- Weiter nach der Auflösung (alle bereit), Überspringen (Mehrheit), Tipp ändern (erlaubt)
- Musikvideo zur Auflösung (an), Handy gilt als weg nach (30 s)

Neue Einstellungen kommen in `app.js` in die Liste `SETS`. Der Fernseher merkt sich die Auswahl.

## Datenschutz

- Profile (Name, Foto, Statistik) liegen nur auf dem jeweiligen Handy. Das Foto wird dort auf 144 × 144 Pixel verkleinert.
- Handys und Fernseher sprechen über öffentliche MQTT-Vermittler, aber Ende-zu-Ende verschlüsselt (AES-GCM). Der Schlüssel entsteht aus dem Code auf dem Fernseher, der täglich wechselt.
- Der Fernseher vergisst Fotos und Spielstand nach drei Stunden, sobald wieder ein Spiel geöffnet wird.

## Dateien

- `songs.js`, `songs2.js`: Songliste. Neue Songs als Zeile `Jahr|Interpret|Titel|Merkmale` ganz unten in `songs2.js` ergänzen, die Merkmale stehen oben in `songs.js`.
- `app.js`, `index.html`: Fernseher und Handy

Hörproben kommen von der iTunes Search API. Das Musikvideo zur Auflösung sucht `video.php` auf dem eigenen Webspace, der YouTube-Schlüssel steht nie in diesem Repo.
