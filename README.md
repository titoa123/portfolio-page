# Portfolio – Alessandro

Persönliches Portfolio für das Modul Web Engineering an der BFH, umgesetzt mit HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt.

Im Projektarchiv lassen sich PlantBuddy, SkillSwap, ParkPrime, Homelab, Portal Islands, Dashboard und Escape the Tide direkt auswählen und über eigene Sprungziele verlinken. Jedes Projekt hat einen aufklappbaren Bereich «Projektdetails». Ohne JavaScript sind alle sieben Projektartikel untereinander lesbar.

Der Rundgang («Projektrundgang» unter der Liste) zeigt jedes Projekt zehn Sekunden lang. Hover und blosser Tastaturfokus lassen ihn weiterlaufen. Wer einen Projektlink anklickt oder mit Enter aktiviert, wählt das Projekt aus und pausiert den Rundgang dauerhaft. Auch «Pause» hält ihn an, und das Öffnen von «Projektdetails» pausiert ihn dauerhaft. Beim Wechsel des Projekts schliessen sich die Details. Erst «Start» beginnt ein volles neues Intervall. Ausserhalb des Sichtfelds oder bei verborgenem Tab ruht der Timer. Bei einem Projekt-Direktlink oder reduzierter Bewegung startet der Rundgang pausiert.

[Live-Seite auf GitHub Pages](https://titoa123.github.io/portfolio-page/)

## Technologien

- **HTML** gliedert die Seite in Start, Projekte, Skills, Mein Weg und Hobbys. Ein Sprunglink führt direkt zum Hauptinhalt.
- **CSS** ordnet die Projektauswahl auf schmalen Bildschirmen über der Detailansicht an. Ab 48rem stehen Auswahl und Detail nebeneinander, und die Auswahlliste zeigt Miniaturen. Sichtbare Fokusrahmen unterstützen die Tastaturbedienung.
- **JavaScript** steuert als ES-Modul die Projektauswahl und den Rundgang, markiert den aktiven Navigationsabschnitt und aktualisiert die Jahreszahl im Footer.
- **GitHub Pages** veröffentlicht die statischen Dateien aus dem Stammverzeichnis von `main`.

## Struktur

```text
index.html         Startseite mit allen Abschnitten und Projektartikeln
css/styles.css     Layout, Typografie, Fokus und Bilddarstellung
js/main.js         Projektauswahl, Rundgang, Navigation und Jahresanzeige
assets/projekte/   Sieben WebP-Motive für Miniaturen und Grossansichten (SkillSwap: Platzhalter)
assets/seiten/     Bilder für Start, Profil und Hobbys
CHANGELOG.md       Änderungen und Prüfergebnisse pro Arbeitspaket
README.md          Projektübersicht
```

Die Ressourcenpfade sind relativ, damit die Seite auch unter dem GitHub-Pages-Pfad `/portfolio-page/` lädt.

## Lokal starten

Mit Node.js und npm im Repository-Stamm einen HTTP-Server starten:

```bash
npx http-server -p 8080 -c-1
```

Danach <http://localhost:8080/> im Browser öffnen.

## Fortschritt

Das Projektarchiv zeigt sieben Projekte, dazu kommen der Zeitstrahl «Mein Weg», fünf Kompetenzbereiche, überarbeiteter Einstieg und Footer (Überarbeitungen Ü13 bis Ü20 auf dem Branch `portfolio-expansion`). Das Motiv für SkillSwap ist ein Platzhalter und muss noch durch die endgültige Illustration ersetzt werden. Die Gesamtprüfung der Erweiterung lief in Chromium. Firefox und WebKit sind für die Erweiterung noch nicht geprüft. Offen sind ausserdem die manuelle Screenreader-Prüfung in Schritt 4.2 und der Test auf echter Touch-Hardware. Einzelheiten stehen im [Changelog](CHANGELOG.md).
