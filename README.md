# Ohrwurm

Musikquiz für den Fernseher. Ein Song läuft, alle raten am eigenen Handy Titel, Interpret und Jahr. Wer am nächsten dran ist, bekommt die Karte. Wer zuerst zehn Karten hat, gewinnt.

App: https://code-eikoff.github.io/hits/

## Einrichtung

Settings → Pages → Source „Deploy from a branch“ → Branch „main“ → Save.

## Regeln

- 45 Sekunden Zeit, die Hörprobe läuft in Schleife.
- Titel richtig: 10 Punkte. Interpret richtig: 10 Punkte. Jahr genau: 10 Punkte, je Jahr daneben einer weniger.
- Die meisten Punkte bekommen die Karte. Bei Gleichstand gewinnt der schnellere Tipp.

## Dateien

- `songs.js`: Songliste. Neue Songs als Zeile `Jahr|Interpret|Titel|Merkmale` unten ergänzen (`d` = deutsch, `r` = Rock/Metal).
- `app.js`, `index.html`: Fernseher und Handy

Hörproben kommen von der iTunes Search API. Das Musikvideo zur Auflösung sucht `video.php` auf dem eigenen Webspace, der YouTube-Schlüssel steht nie in diesem Repo. Handys und Fernseher sprechen über öffentliche MQTT-Vermittler.
