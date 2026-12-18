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

Alle Seiten funktionieren ohne JavaScript (auf Deutsch).

### Englische Version

Es gibt nur einen Satz Seiten, die deutschen. Die englische Fassung entsteht im Browser: Das HTML enthält überall den deutschen Originaltext, und `js/translate.js` ersetzt ihn mit den Einträgen aus der Sprachdatei `data/i18n/en.json`. Ohne JavaScript bleibt die Seite deshalb vollständig auf Deutsch lesbar.

- **Sprachwähler** oben rechts neben der Navigation (DE | EN), per Tastatur bedienbar. Beim Wechsel ändern sich Texte, Bild- und Beschriftungstexte (`alt`, `aria-label`), Seitentitel, Meta-Angaben, `lang`-Attribut sowie Datums- und Zahlenformate (Datum und Uhrzeit immer in Zürcher Zeit).
- **Die Sprache steckt in der Adresse:** `projekte.html?lang=en#plantbuddy` öffnet die Seite auf Englisch am Projekt. Interne Links tragen `?lang=en` weiter. Zusätzlich merkt sich der Browser die letzte Wahl (`localStorage`, kein Cookie, keine Übertragung). Reihenfolge: Adresse, gemerkte Wahl, Deutsch. Es gibt keine automatische Erkennung der Browsersprache.
- **Alte Adressen** `en/index.html`, `en/my-path.html`, `en/projects.html` und `en/hobbies.html` bleiben als kleine Weiterleitungen auf die Hauptseiten mit `?lang=en` bestehen (Anker bleibt erhalten).
- **Fehlende Übersetzungen** fallen auf den deutschen Text zurück und erzeugen keine Fehler. Mit `?i18n=check` an der Adresse (zusammen mit `?lang=en`) listet die Konsole die Texte ohne englischen Eintrag.

#### Übersetzung pflegen

`data/i18n/en.json` ist eine flache Liste: Der Schlüssel ist der deutsche Text genau so, wie er im HTML steht (Leerraum wird zusammengefasst), der Wert die englische Fassung. Das gilt auch für `alt`, `aria-label`, `title` und die Meta-Beschreibungen sowie für die wenigen Texte, die das JavaScript selbst erzeugt (Ladeanzeige, GitHub-Hinweise). Absätze mit eingebetteten Links tragen im HTML `data-i18n-html`; dort ist der ganze Inhalt des Absatzes inklusive der Links der Schlüssel. Wer einen deutschen Text ändert, ändert auch den Schlüssel in der Sprachdatei. Namen, Technologien und Zahlen, die in beiden Sprachen gleich sind, brauchen keinen Eintrag. Die englischen Texte sind britisches Englisch.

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
| `js/redirect.js` | leitet alte Adressen auf die neuen Seiten um |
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

### Projektdaten pflegen

Die Projekte stehen nur noch einmal pro Sprache: Der deutsche Text steht im statischen HTML (`projekte.html` für Text, Technologien, Bild und «Projektdetails», `index.html` für die drei Projekte der Startseite). Der englische Text steht in `data/i18n/en.json`, mit dem deutschen Satz als Schlüssel. Es gibt keine zweite Datenquelle und kein JSON mit denselben Inhalten. Bei einer Änderung an einem Projekt:

1. Den deutschen Text in `projekte.html` (und bei Bedarf `index.html`) anpassen.
2. In `data/i18n/en.json` den Eintrag mit dem alten deutschen Satz als Schlüssel suchen und Schlüssel sowie englischen Wert anpassen.

Vergisst man Schritt 2, bleibt dieser Text auf Englisch einfach deutsch stehen.

## Dateistruktur

```text
index.html         Startseite
projekte.html      Alle sieben Projekte und GitHub-Abschnitt
mein-weg.html      Zeitstrahl, Was ich daraus mache, Skills
hobbys.html        Hobbys als Kapitel
en/                Vier kleine Weiterleitungen alter englischer Adressen auf die Hauptseiten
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
