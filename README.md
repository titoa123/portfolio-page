# Portfolio – Alessandro

Persönliches Portfolio für das Modul Web Engineering an der BFH, umgesetzt mit HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt.

Die Website besteht aus vier Seiten: Start, Mein Weg, Projekte und Hobbys. Auf der Projektseite stehen PlantBuddy, SkillSwap, ParkPrime, Homelab, Portal Islands, Dashboard und Escape the Tide gross untereinander, jeweils mit aufklappbaren «Projektdetails», dazu der Abschnitt «Quellcode auf GitHub». «Mein Weg» enthält den Zeitstrahl mit Fortschrittslinie, «Was ich daraus mache», die Skills und die Übersicht «Skills in Projekten und Beruf», «Hobbys» ein Kapitel pro Hobby. Alle Seiten funktionieren ohne JavaScript.

[Live-Seite auf GitHub Pages](https://titoa123.github.io/portfolio-page/)

## Technologien

- **HTML** gliedert vier Seiten mit gemeinsamer Navigation. Ein Sprunglink führt direkt zum Hauptinhalt.
- **CSS** ordnet Projekte ab 64rem mit Text links und Bild rechts an, mobil untereinander. Sichtbare Fokusrahmen unterstützen die Tastaturbedienung.
- **JavaScript** (ES-Module, je Aufgabe eine Datei) aktualisiert die Jahreszahl im Footer, füllt die Linie des Zeitstrahls beim Scrollen (nicht bei reduzierter Bewegung), leitet alte Adressen auf die neuen Seiten um, stellt die Projekte aus `data/projects.json` dar, baut die Übersicht «Skills in Projekten und Beruf» und zeigt auf der Projektseite die Sprachanteile des öffentlichen GitHub-Repositories (Abruf von `api.github.com`, erst wenn der Abschnitt sichtbar wird, ohne Cookies und Zugangsdaten, immer der aktuelle Stand, erneuert beim Zurückkehren zum Tab nach über einer Minute). Ohne JavaScript bleiben alle Inhalte als statisches HTML lesbar.
- **GitHub Pages** veröffentlicht die statischen Dateien aus dem Stammverzeichnis von `main`.

## Struktur

```text
index.html         Startseite: Hero, drei Projekte, Teaser Mein Weg und Hobbys, Kontakt
projekte.html      Alle sieben Projekte
mein-weg.html      Zeitstrahl, Was ich daraus mache, Skills
hobbys.html        Hobbys als Kapitel
ueber-mich.html    Nur noch Weiterleitung auf mein-weg.html
css/styles.css     Layout, Typografie, Fokus und Bilddarstellung
js/main.js         Einstieg, startet die Module
js/footer.js       Jahresanzeige
js/redirect.js     Umleitung alter Adressen
js/timeline.js     Fortschrittslinie des Zeitstrahls
js/projects.js     Projekte aus der JSON-Datei darstellen
js/skill-matrix.js Übersicht Skills und Projekte
js/github.js       Sprachanteile des öffentlichen Repositories
js/dom.js          Hilfsfunktion zum Erzeugen von Elementen
data/projects.json Daten der sieben Projekte
assets/projekte/   Sieben WebP-Motive der Projekte
assets/seiten/     Porträt für die Startseite, Profil- und Hobbybilder
CHANGELOG.md       Änderungen und Prüfergebnisse pro Arbeitspaket
README.md          Projektübersicht
```

Die Projekte stehen zweimal: in `data/projects.json` (Quelle für die Darstellung mit JavaScript) und als statisches HTML in `projekte.html` und `index.html` (Rückfall ohne JavaScript). Bei Änderungen an einem Projekt müssen beide angepasst werden.

Die Ressourcenpfade sind relativ, damit die Seite auch unter dem GitHub-Pages-Pfad `/portfolio-page/` lädt.

## Lokal starten

Die Projektdaten werden per `fetch` geladen, deshalb funktioniert die Seite nicht über `file://`. Mit Node.js und npm im Repository-Stamm einen HTTP-Server starten:

```bash
npx http-server -p 8080 -c-1
```

Danach <http://localhost:8080/> im Browser öffnen.

## Fortschritt

Vier Seiten mit sieben Projekten, Zeitstrahl «Mein Weg», fünf Kompetenzbereichen, Skills-Übersicht, GitHub-Anbindung und vier Hobbys (Überarbeitungen Ü13 bis Ü32). Die Prüfung lief in Chromium. Firefox und WebKit sind noch nicht geprüft. Offen sind ausserdem die manuelle Screenreader-Prüfung in Schritt 4.2 und der Test auf echter Touch-Hardware. Das Porträt auf der Startseite ist eingebaut. Einzelheiten stehen im [Changelog](CHANGELOG.md).
