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

## Funktionen

- **Zweisprachig:** Deutsch und Englisch mit Sprachwähler (DE | EN); die Wahl steckt in der Adresse (`?lang=en`, teilbar) und wird im Browser gemerkt (`localStorage`, kein Cookie).
- **Ohne JavaScript lesbar:** Alle Inhalte stehen als deutsches HTML in den Seiten, die englische Fassung entsteht im Browser aus `data/i18n/en.json`.
- **Aufklappbare Projektdetails:** Sieben Projekte mit Direktlinks auf die Projekt-Ids (`projekte.html#plantbuddy`).
- **Zeitstrahl:** Die Fortschrittslinie füllt sich beim Scrollen (nicht bei reduzierter Bewegung).
- **GitHub-Anbindung:** Sprachanteile und letzte Änderung des öffentlichen Repositories dieser Website, abgerufen erst bei Sichtbarkeit (ohne Cookies, Zugangsdaten und Referrer).
- **Eingebetteter Prototyp:** Klickbarer ParkPrime-Prototyp von Figma mit Ladeanzeige.
- **Responsiv:** Getestet bei 320, 768, 1024 und 1440 px.
- **Barrierearm:** Sprunglink zum Hauptinhalt, sichtbare Fokusrahmen, Tastaturbedienung, Alternativtexte, reduzierte Bewegung wird beachtet.
- **Eigene Fehlerseite:** `404.html` mit Weg zurück zur Startseite; alte Adressen (`ueber-mich.html`, frühere Anker) werden umgeleitet.

## Technik

- **HTML** gliedert vier Seiten mit gemeinsamer Navigation. Ein Sprunglink führt direkt zum Hauptinhalt.
- **CSS** (`css/styles.css`) ordnet Projekte ab 64rem mit Text links und Bild rechts an, mobil untereinander. Sichtbare Fokusrahmen unterstützen die Tastaturbedienung.
- **JavaScript** besteht aus ES-Modulen mit je einer Aufgabe. `js/main.js` startet sie, jedes Modul prüft selbst, ob seine Elemente auf der Seite vorhanden sind. Ohne JavaScript bleiben alle Inhalte als statisches HTML lesbar.
- **GitHub Pages** veröffentlicht die statischen Dateien aus dem Stammverzeichnis von `main`.

| Modul | Aufgabe |
|---|---|
| `js/footer.js` | aktualisiert die Jahreszahl im Footer |
| `js/early-lang.js` | blendet die Seite beim Aufruf einer englischen Adresse kurz aus, bis die Übersetzung eingesetzt ist |
| `js/i18n.js` | wählt die Sprache (Adresse, gemerkte Wahl), lädt die Sprachdatei und erzeugt die vom JavaScript gebrauchten Texte |
| `js/translate.js` | ersetzt die deutschen Texte der Seite durch die Einträge der Sprachdatei |
| `js/language-switch.js` | baut den Sprachwähler (DE \| EN) im Kopfbereich auf |
| `js/redirect.js` | leitet alte Adressen (frühere Anker der einseitigen Version) auf die neuen Seiten um |
| `js/timeline.js` | füllt die Linie des Zeitstrahls beim Scrollen (nicht bei reduzierter Bewegung) |
| `js/prototype.js` | zeigt beim eingebetteten Figma-Prototyp eine Ladeanzeige |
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

### Projekte und Übersetzung pflegen

Der deutsche Text steht im statischen HTML (`projekte.html`, `index.html` für die drei Projekte der Startseite). Der englische Text steht in `data/i18n/en.json`: eine flache Liste, deren Schlüssel der deutsche Text genau so ist, wie er im HTML steht (Leerraum wird zusammengefasst), der Wert die englische Fassung (britisches Englisch). Das gilt auch für `alt`, `aria-label`, `title`, Meta-Beschreibungen und die Texte, die das JavaScript selbst erzeugt. Absätze mit eingebetteten Links tragen `data-i18n-html`; dort ist der ganze Inhalt der Schlüssel. Bei einer Änderung also den deutschen Text im HTML und den Schlüssel in `en.json` anpassen. Fehlt ein Eintrag, bleibt der Text deutsch und es entsteht kein Fehler; mit `?lang=en&i18n=check` listet die Konsole alle Texte ohne englischen Eintrag.

## Dateistruktur

```text
index.html         Startseite
projekte.html      Alle sieben Projekte und GitHub-Abschnitt
mein-weg.html      Zeitstrahl, Was ich daraus mache, Skills
hobbys.html        Hobbys als Kapitel
ueber-mich.html    Nur noch Weiterleitung auf mein-weg.html
404.html           Fehlerseite für unbekannte Adressen (absolute Pfade)
css/styles.css     Layout, Typografie, Fokus und Bilddarstellung
js/                ES-Module (main.js, footer.js, redirect.js, timeline.js, prototype.js,
                   github.js, dom.js, i18n.js, translate.js, language-switch.js)
                   und early-lang.js (klassisches Skript im Seitenkopf)
data/i18n/en.json  Sprachdatei: deutscher Text → englischer Text
assets/projekte/   Sieben WebP-Motive der Projekte
assets/seiten/     Porträt für die Startseite, Profil- und Hobbybilder
CHANGELOG.md       Änderungen und Prüfergebnisse pro Arbeitspaket
README.md          Projektübersicht
```

Die Ressourcenpfade sind relativ, damit die Seite auch unter dem GitHub-Pages-Pfad `/portfolio-page/` lädt. Ausnahme ist `404.html` mit absoluten Pfaden, weil sie unter beliebigen Adressen ausgeliefert wird.

## Lokal starten

Die Sprachdatei wird per `fetch` geladen, deshalb funktioniert die Seite nicht über `file://`. Mit Node.js und npm im Repository-Stamm einen HTTP-Server starten:

```bash
npx http-server -p 8080 -c-1
```

Danach <http://localhost:8080/> im Browser öffnen.

## Lizenz

© 2026 Alessandro Titolo. Alle Rechte vorbehalten.
