# Portfolio – Alessandro

Persönliches Portfolio für das Modul Web Engineering an der BFH, umgesetzt mit HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt.

**[Live-Seite auf GitHub Pages](https://titoa123.github.io/portfolio-page/)**

## Inhalt der Website

| Seite | Datei | Inhalt |
|---|---|---|
| Start | `index.html` | Hero mit Porträt, drei Projekte, Teaser zu Mein Weg und Hobbys, Kontakt |
| Mein Weg | `mein-weg.html` | Zeitstrahl mit Fortschrittslinie, «Was ich daraus mache», fünf Kompetenzbereiche mit Skills |
| Projekte | `projekte.html` | PlantBuddy, SkillSwap, ParkPrime, Homelab, Portal Islands, Dashboard und Escape the Tide gross untereinander, jeweils mit aufklappbaren «Projektdetails», dazu der Abschnitt «Quellcode auf GitHub» |
| Hobbys | `hobbys.html` | Ein Kapitel pro Hobby (vier Hobbys) |
| (Weiterleitung) | `ueber-mich.html` | Leitet auf `mein-weg.html` um |
| (Fehlerseite) | `404.html` | Wird von GitHub Pages bei unbekannten Adressen angezeigt, mit Button zur Startseite |

Alle Seiten funktionieren ohne JavaScript.

### Englische Version

Jede Seite gibt es auch auf Englisch im Ordner `en/` (`en/index.html`, `en/my-path.html`, `en/projects.html`, `en/hobbies.html`). Der Sprachwähler im Kopfbereich verlinkt auf die jeweils andere Fassung und behält den Abschnitt (`#...`) bei. Die Sprache steckt in der Adresse, ein geteilter Link zeigt also dieselbe Sprache. Es gibt keine automatische Weiterleitung nach Browsersprache. Die Fehlerseite `404.html` ist zweisprachig.

## Technik

- **HTML** gliedert vier Seiten mit gemeinsamer Navigation. Ein Sprunglink führt direkt zum Hauptinhalt.
- **CSS** (`css/styles.css`) ordnet Projekte ab 64rem mit Text links und Bild rechts an, mobil untereinander. Sichtbare Fokusrahmen unterstützen die Tastaturbedienung.
- **JavaScript** besteht aus ES-Modulen mit je einer Aufgabe. `js/main.js` startet sie, jedes Modul prüft selbst, ob seine Elemente auf der Seite vorhanden sind. Ohne JavaScript bleiben alle Inhalte als statisches HTML lesbar.
- **GitHub Pages** veröffentlicht die statischen Dateien aus dem Stammverzeichnis von `main`.

| Modul | Aufgabe |
|---|---|
| `js/footer.js` | aktualisiert die Jahreszahl im Footer |
| `js/i18n.js` | Sprache der Seite und die vom JavaScript erzeugten Texte |
| `js/language-switch.js` | macht aus den Sprachlinks ein Auswahlmenü |
| `js/redirect.js` | leitet alte Adressen auf die neuen Seiten um |
| `js/timeline.js` | füllt die Linie des Zeitstrahls beim Scrollen (nicht bei reduzierter Bewegung) |
| `js/projects.js` | stellt die Projekte aus `data/projects.json` bzw. `data/projects.en.json` dar |
| `js/github.js` | zeigt die Sprachanteile des öffentlichen GitHub-Repositories |
| `js/dom.js` | Hilfsfunktion zum Erzeugen von Elementen |

### GitHub-Anbindung und Datenschutz

Der Abschnitt «Quellcode auf GitHub» ruft `api.github.com` erst ab, wenn er sichtbar wird. Der Abruf läuft ohne Cookies, Zugangsdaten und Referrer und liefert immer den aktuellen Stand. Er wird erneuert, wenn man nach über einer Minute zum Tab zurückkehrt. Im Hintergrund wird nichts abgefragt. Eingebunden ist nur das öffentliche Repository dieser Website.

### Externe Dienste (APIs)

| Dienst | Verwendung |
|---|---|
| [GitHub REST API](https://docs.github.com/en/rest) | Angaben zum öffentlichen Repository dieser Website (Sprachanteile, letzte Änderung) im Abschnitt «Quellcode auf GitHub» |
| [Figma](https://www.figma.com/) (eingebetteter Prototyp) | Klickbarer ParkPrime-Prototyp auf der Projektseite |

Die GitHub-API wird ohne API-Key genutzt. Es liegen keine Schlüssel, Tokens oder Passwörter im Code.

### Projektdaten pflegen

Die Projekte stehen zweimal pro Sprache: in `data/projects.json` bzw. `data/projects.en.json` (Quelle für die Darstellung mit JavaScript) und als statisches HTML in `projekte.html` und `index.html` bzw. `en/projects.html` und `en/index.html` (Rückfall ohne JavaScript). Bei Änderungen an einem Projekt müssen alle vier Stellen angepasst werden.

## Dateistruktur

```text
index.html         Startseite
projekte.html      Alle sieben Projekte und GitHub-Abschnitt
mein-weg.html      Zeitstrahl, Was ich daraus mache, Skills
hobbys.html        Hobbys als Kapitel
en/                Englische Fassung der vier Seiten (index, my-path, projects, hobbies)
ueber-mich.html    Nur noch Weiterleitung auf mein-weg.html
404.html           Fehlerseite für unbekannte Adressen (absolute Pfade)
css/styles.css     Layout, Typografie, Fokus und Bilddarstellung
js/                ES-Module (main.js, footer.js, redirect.js, timeline.js,
                   projects.js, github.js, dom.js, i18n.js, language-switch.js)
data/              Daten der sieben Projekte (projects.json, projects.en.json)
assets/projekte/   Sieben WebP-Motive der Projekte
assets/seiten/     Porträt für die Startseite, Profil- und Hobbybilder
CHANGELOG.md       Änderungen und Prüfergebnisse pro Arbeitspaket
README.md          Projektübersicht
```

Die Ressourcenpfade sind relativ, damit die Seite auch unter dem GitHub-Pages-Pfad `/portfolio-page/` lädt. Ausnahme ist `404.html` mit absoluten Pfaden, weil sie unter beliebigen Adressen ausgeliefert wird.

## Lokal starten

Die Projektdaten werden per `fetch` geladen, deshalb funktioniert die Seite nicht über `file://`. Mit Node.js und npm im Repository-Stamm einen HTTP-Server starten:

```bash
npx http-server -p 8080 -c-1
```

Danach <http://localhost:8080/> im Browser öffnen.

## Stand

Vier Seiten, jeweils auf Deutsch und Englisch, mit sieben Projekten, Zeitstrahl «Mein Weg», fünf Kompetenzbereichen, GitHub-Anbindung und vier Hobbys (Überarbeitungen Ü13 bis Ü34, dazu datierte Korrekturen). Das Porträt auf der Startseite ist eingebaut. Einzelheiten stehen im [Changelog](CHANGELOG.md).

### Geprüft

Chromium, Firefox und WebKit unter Linux (Breiten von 320 bis 1920 px, mit und ohne JavaScript), HTML und CSS mit dem Nu Html Checker (keine Meldungen), automatische Barrierefreiheitsprüfung mit axe-core, Tastaturbedienung, reduzierte Bewegung.

### Noch offen

- Firefox, WebKit und Screenreader für die englische Version und den Sprachwähler.
- Die manuelle Screenreader-Prüfung in Schritt 4.2 steht aus.
- Der Test auf echter Touch-Hardware und in echtem Safari (WebKit unter Linux ist geprüft) steht aus.
- Startbildschirm und Schärfe des Figma-Prototyps im echten Browser.

## Lizenz

© 2026 Alessandro. Alle Rechte vorbehalten.
