# Portfolio – Alessandro

Persönliches Portfolio für das Modul Web Engineering an der BFH, umgesetzt mit HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt.

Die Website besteht aus drei Seiten: Start, Projekte und Über mich. Auf der Projektseite stehen PlantBuddy, SkillSwap, ParkPrime, Homelab, Portal Islands, Dashboard und Escape the Tide gross untereinander, jeweils mit aufklappbaren «Projektdetails» und Sprungzeile oben. «Über mich» enthält Zeitstrahl, Skills und Hobbys. Alle Seiten funktionieren ohne JavaScript.

[Live-Seite auf GitHub Pages](https://titoa123.github.io/portfolio-page/)

## Technologien

- **HTML** gliedert drei Seiten mit gemeinsamer Navigation. Ein Sprunglink führt direkt zum Hauptinhalt.
- **CSS** ordnet Projekte ab 64rem mit Text links und Bild rechts an, mobil untereinander. Sichtbare Fokusrahmen unterstützen die Tastaturbedienung.
- **JavaScript** (ES-Modul) aktualisiert die Jahreszahl im Footer und leitet alte Fragment-Adressen auf die neuen Seiten um.
- **GitHub Pages** veröffentlicht die statischen Dateien aus dem Stammverzeichnis von `main`.

## Struktur

```text
index.html         Startseite
projekte.html      Alle sieben Projekte
ueber-mich.html    Mein Weg, Skills und Hobbys
css/styles.css     Layout, Typografie, Fokus und Bilddarstellung
js/main.js         Jahresanzeige und Umleitung alter Adressen
assets/projekte/   Sieben WebP-Motive der Projekte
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

Drei Seiten mit sieben Projekten, Zeitstrahl «Mein Weg», fünf Kompetenzbereichen und Hobbys (Überarbeitungen Ü13 bis Ü24). Die Prüfung lief in Chromium. Firefox und WebKit sind noch nicht geprüft. Offen sind ausserdem die manuelle Screenreader-Prüfung in Schritt 4.2 und der Test auf echter Touch-Hardware. Das Foto für die Startseite folgt. Einzelheiten stehen im [Changelog](CHANGELOG.md).
