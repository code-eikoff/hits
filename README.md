# Ohrwurm

Musikquiz für den Fernseher. Ein Song läuft, alle raten am eigenen Handy Titel, Interpret und Jahr. Wer am nächsten dran ist, bekommt die Karte. Wer zuerst zehn Karten hat, gewinnt.

App: https://code-eikoff.github.io/hits/

## Einrichtung

Settings → Pages → Source „Deploy from a branch“ → Branch „main“ → Save.

## Regeln

- 45 Sekunden Zeit, die Hörprobe läuft in Schleife.
- Titel richtig: 10 Punkte. Interpret richtig: 10 Punkte. Jahr genau: 10 Punkte, je Jahr daneben einer weniger.
- Die meisten Punkte bekommen die Karte. Bei Gleichstand gewinnt der schnellere Tipp.
- Weiter geht es erst, wenn alle verbundenen Handys „Bereit“ gedrückt haben. Wer länger als 30 Sekunden weg ist, zählt nicht mit.
- Überspringen braucht die Mehrheit. Am Fernseher geht beides auch allein, aber nur nach einer Rückfrage.

## Datenschutz

- Profile (Name, Foto, Statistik) liegen nur auf dem jeweiligen Handy. Das Foto wird dort auf 144 × 144 Pixel verkleinert.
- Handys und Fernseher sprechen über öffentliche MQTT-Vermittler, aber Ende-zu-Ende verschlüsselt (AES-GCM). Der Schlüssel entsteht aus dem Code auf dem Fernseher, der täglich wechselt.
- Der Fernseher vergisst Fotos und Spielstand nach drei Stunden, sobald wieder ein Spiel geöffnet wird.

## Dateien

- `songs.js`: Songliste. Neue Songs als Zeile `Jahr|Interpret|Titel|Merkmale` ganz unten ergänzen, die Merkmale stehen oben in der Datei.
- `app.js`, `index.html`: Fernseher und Handy

Hörproben kommen von der iTunes Search API. Das Musikvideo zur Auflösung sucht `video.php` auf dem eigenen Webspace, der YouTube-Schlüssel steht nie in diesem Repo.
