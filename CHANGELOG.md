# Changelog

Dieses Dokument hält fest, was an der Website geändert wurde, warum, und wie es geprüft wurde. Die neuesten Einträge stehen oben.

**Aufbau eines Eintrags:** `## Überarbeitung ÜXX – Titel` für Überarbeitungspakete (fortlaufend nummeriert), `## Datum – Titel` für kleinere Korrekturen und Ergänzungen. Darunter stehen nur die jeweils relevanten Abschnitte: Neu, Geändert, Korrigiert, Entfernt, Warum, Getestet, Offen. Erledigte Hinweise in älteren Einträgen sind durchgestrichen und mit dem erledigenden Eintrag ergänzt.

<details>
<summary>Übersicht aller Einträge</summary>

- [2026-12-18 – Prototyp: Zoom nur mit Maus, auf Touch-Geräten 1](#2026-12-18--prototyp-zoom-nur-mit-maus-auf-touch-geräten-1)
- [2026-12-18 – Sprachwähler per Tipp bedienbar, Prototyp einheitlich](#2026-12-18--sprachwähler-per-tipp-bedienbar-prototyp-einheitlich)
- [2026-12-18 – Mobile Ansicht: Prototyp, Sprachwähler, Formulierung](#2026-12-18--mobile-ansicht-prototyp-sprachwähler-formulierung)
- [2026-12-18 – Vollständiger Name auf der Website](#2026-12-18--vollständiger-name-auf-der-website)
- [2026-12-18 – Repo aufgeräumt: Ordner en/ entfernt, README gekürzt](#2026-12-18--repo-aufgeräumt-ordner-en-entfernt-readme-gekürzt)
- [Überarbeitung Ü35 – Englisch über eine Sprachdatei statt eigener Seiten](#überarbeitung-ü35--englisch-über-eine-sprachdatei-statt-eigener-seiten)
- [2026-12-18 – Ladeanzeige des Prototyps bleibt länger sichtbar](#2026-12-18--ladeanzeige-des-prototyps-bleibt-länger-sichtbar)
- [2026-12-18 – Hobbys: Kontrast der Kapitelnummern](#2026-12-18--hobbys-kontrast-der-kapitelnummern)
- [2026-12-18 – README: APIs und Lizenz, Porträt-Rand schmaler](#2026-12-18--readme-apis-und-lizenz-porträt-rand-schmaler)
- [2026-12-17 – Ungenutzte CSS-Regeln entfernt](#2026-12-17--ungenutzte-css-regeln-entfernt)
- [2026-12-17 – Kontaktbereich: Adresse als Link im Teaser-Stil](#2026-12-17--kontaktbereich-adresse-als-link-im-teaser-stil)
- [2026-12-17 – GitHub-Anbindung: Uhrzeit bei «Letzte Änderung»](#2026-12-17--github-anbindung-uhrzeit-bei-letzte-änderung)
- [2026-12-17 – Sprachbalken: deutlicher unterscheidbare Farben](#2026-12-17--sprachbalken-deutlicher-unterscheidbare-farben)
- [2026-12-17 – Ladeanzeige für den ParkPrime-Prototyp](#2026-12-17--ladeanzeige-für-den-parkprime-prototyp)
- [Überarbeitung Ü34 – Englische Version mit Sprachwähler](#überarbeitung-ü34--englische-version-mit-sprachwähler)
- [2026-12-17 – Skills-Übersicht (Matrix) entfernt](#2026-12-17--skills-übersicht-matrix-entfernt)
- [2026-12-17 – Eigene 404-Seite](#2026-12-17--eigene-404-seite)
- [2026-12-17 – Prüfung in Firefox und WebKit](#2026-12-17--prüfung-in-firefox-und-webkit)
- [2026-12-17 – ParkPrime-Prototyp: Startbildschirm festgelegt](#2026-12-17--parkprime-prototyp-startbildschirm-festgelegt)
- [Überarbeitung Ü33 – Gesamtprüfung](#überarbeitung-ü33--gesamtprüfung)
- [2026-12-17 – PlantBuddy-Technologien, Angaben bestätigt](#2026-12-17--plantbuddy-technologien-angaben-bestätigt)
- [2026-12-17 – GitHub-Anbindung: immer der aktuelle Stand](#2026-12-17--github-anbindung-immer-der-aktuelle-stand)
- [2026-12-17 – Skills-Übersicht: Beruf, weitere Zuordnungen, Dashboard-Link](#2026-12-17--skills-übersicht-beruf-weitere-zuordnungen-dashboard-link)
- [Überarbeitung Ü32 – GitHub-Anbindung auf der Projektseite](#überarbeitung-ü32--github-anbindung-auf-der-projektseite)
- [Überarbeitung Ü31 – Skills in meinen Projekten (Matrix)](#überarbeitung-ü31--skills-in-meinen-projekten-matrix)
- [Überarbeitung Ü30 – Projektdaten aus JSON-Datei](#überarbeitung-ü30--projektdaten-aus-json-datei)
- [Überarbeitung Ü29 – JavaScript in Module aufgeteilt](#überarbeitung-ü29--javascript-in-module-aufgeteilt)
- [2026-12-17 – Startseite: Porträt im Hero](#2026-12-17--startseite-porträt-im-hero)
- [2026-12-17 – Hobbytexte ausgebaut](#2026-12-17--hobbytexte-ausgebaut)
- [2026-12-17 – Hobby Technik mit Bild, Hobby-Teaser persönlicher](#2026-12-17--hobby-technik-mit-bild-hobby-teaser-persönlicher)
- [2026-12-17 – Startseite: Projekte und Teaser (Konzept C3)](#2026-12-17--startseite-projekte-und-teaser-konzept-c3)
- [2026-12-17 – Skills: Bemerkung als Unterüberschrift](#2026-12-17--skills-bemerkung-als-unterüberschrift)
- [2026-12-17 – ParkPrime-Prototyp scharf, Rahmen als Handy-Blende](#2026-12-17--parkprime-prototyp-scharf-rahmen-als-handy-blende)
- [2026-12-17 – Kontakt in der Fusszeile, Kontakttext](#2026-12-17--kontakt-in-der-fusszeile-kontakttext)
- [2026-12-17 – ParkPrime-Prototyp füllt den Rahmen](#2026-12-17--parkprime-prototyp-füllt-den-rahmen)
- [2026-12-17 – Skills: Präsentationen](#2026-12-17--skills-präsentationen)
- [2026-12-17 – Skills: Miro entfernt](#2026-12-17--skills-miro-entfernt)
- [2026-12-17 – Zeitstrahl: gleichmässige Füllung ab dem ersten Scrollen](#2026-12-17--zeitstrahl-gleichmässige-füllung-ab-dem-ersten-scrollen)
- [2026-12-17 – Skills: Bemerkung ausgerichtet](#2026-12-17--skills-bemerkung-ausgerichtet)
- [2026-12-17 – Startseite: Links zu den Seiten und Kontakt](#2026-12-17--startseite-links-zu-den-seiten-und-kontakt)
- [2026-12-17 – Skill-Tags: Diagramme, Methoden, Werkzeuge](#2026-12-17--skill-tags-diagramme-methoden-werkzeuge)
- [2026-12-17 – Skill-Tags erweitert](#2026-12-17--skill-tags-erweitert)
- [2026-12-17 – Zeitstrahl-Linie am Seitenanfang, ParkPrime-Beitrag](#2026-12-17--zeitstrahl-linie-am-seitenanfang-parkprime-beitrag)
- [2026-12-17 – Projektdetails vereinheitlicht](#2026-12-17--projektdetails-vereinheitlicht)
- [2026-12-17 – Projekttexte geprüft und überarbeitet](#2026-12-17--projekttexte-geprüft-und-überarbeitet)
- [2026-12-17 – Korrekturen Mein Weg, Hobbys und Projekte](#2026-12-17--korrekturen-mein-weg-hobbys-und-projekte)
- [Überarbeitung Ü28 – Mein Weg und Hobbys als eigene Seiten](#überarbeitung-ü28--mein-weg-und-hobbys-als-eigene-seiten)
- [Überarbeitung Ü27 – Projekttexte überarbeitet](#überarbeitung-ü27--projekttexte-überarbeitet)
- [Überarbeitung Ü26 – Sprungzeile auf der Projektseite entfernt](#überarbeitung-ü26--sprungzeile-auf-der-projektseite-entfernt)
- [Überarbeitung Ü25 – Projektseite wärmer gestaltet, Technologien ergänzt](#überarbeitung-ü25--projektseite-wärmer-gestaltet-technologien-ergänzt)
- [Überarbeitung Ü24 – Gesamtprüfung und Dokumentation des Umbaus](#überarbeitung-ü24--gesamtprüfung-und-dokumentation-des-umbaus)
- [Überarbeitung Ü23 – Startseite für ein Foto vorbereitet](#überarbeitung-ü23--startseite-für-ein-foto-vorbereitet)
- [Überarbeitung Ü22 – Projektseite mit allen Projekten](#überarbeitung-ü22--projektseite-mit-allen-projekten)
- [Überarbeitung Ü21 – Seitenstruktur und Navigation](#überarbeitung-ü21--seitenstruktur-und-navigation)
- [2026-12-16 – Neues ParkPrime-Motiv](#2026-12-16--neues-parkprime-motiv)
- [2026-12-16 – Skills: Python und SQL](#2026-12-16--skills-python-und-sql)
- [2026-12-16 – Rundgang: acht Sekunden, ohne sichtbare Beschriftung](#2026-12-16--rundgang-acht-sekunden-ohne-sichtbare-beschriftung)
- [2026-12-16 – Korrektur der Projektansicht](#2026-12-16--korrektur-der-projektansicht)
- [2026-12-16 – Grafiken SkillSwap und ParkPrime](#2026-12-16--grafiken-skillswap-und-parkprime)
- [Überarbeitung Ü20 – Gesamtprüfung und Dokumentation](#überarbeitung-ü20--gesamtprüfung-und-dokumentation)
- [Überarbeitung Ü19 – Hobbys und Footer](#überarbeitung-ü19--hobbys-und-footer)
- [Überarbeitung Ü18 – Startseite und Navigation](#überarbeitung-ü18--startseite-und-navigation)
- [Überarbeitung Ü17 – Skills erweitern](#überarbeitung-ü17--skills-erweitern)
- [Überarbeitung Ü16 – Mein Weg](#überarbeitung-ü16--mein-weg)
- [Überarbeitung Ü15 – Projektarchiv mit sieben Projekten](#überarbeitung-ü15--projektarchiv-mit-sieben-projekten)
- [Überarbeitung Ü14 – Projektgrafik ParkPrime](#überarbeitung-ü14--projektgrafik-parkprime)
- [Überarbeitung Ü13 – Projektinhalte vorbereiten](#überarbeitung-ü13--projektinhalte-vorbereiten)
- [2026-11-28 – Projektrundgang und Fortschritt in der README](#2026-11-28--projektrundgang-und-fortschritt-in-der-readme)
- [2026-11-28 – Ladeverhalten der Hobbygalerie](#2026-11-28--ladeverhalten-der-hobbygalerie)
- [Überarbeitung Ü12 – Projektarchiv ohne Sprünge](#überarbeitung-ü12--projektarchiv-ohne-sprünge)
- [Überarbeitung Ü11 – Integration und Dokumentation](#überarbeitung-ü11--integration-und-dokumentation)
- [Überarbeitung Ü10 – Automatischer Projektrundgang](#überarbeitung-ü10--automatischer-projektrundgang)
- [Überarbeitung Ü9 – Projektkatalog](#überarbeitung-ü9--projektkatalog)
- [Überarbeitung Ü8 – Grundlayout und Seiten](#überarbeitung-ü8--grundlayout-und-seiten)
- [Überarbeitung Ü7 – Projektgrafiken](#überarbeitung-ü7--projektgrafiken)
- [2026-11-25 – Arbeitspaket 4.1 – Browser-Kompatibilität](#2026-11-25--arbeitspaket-41--browser-kompatibilität)
- [2026-11-25 – Überarbeitung Ü6 – Dokumentation aktualisieren](#2026-11-25--überarbeitung-ü6--dokumentation-aktualisieren)
- [2026-11-23 – Überarbeitung Ü5 – Karten und Abstände abstimmen](#2026-11-23--überarbeitung-ü5--karten-und-abstände-abstimmen)
- [2026-11-23 – Überarbeitung Ü4 – Texte straffen](#2026-11-23--überarbeitung-ü4--texte-straffen)
- [2026-11-23 – Überarbeitung Ü3 – Kontakt und Profil bereinigen](#2026-11-23--überarbeitung-ü3--kontakt-und-profil-bereinigen)
- [2026-11-23 – Überarbeitung Ü2 – PlantBuddy auf belegte Inhalte kürzen](#2026-11-23--überarbeitung-ü2--plantbuddy-auf-belegte-inhalte-kürzen)
- [2026-11-23 – Überarbeitung Ü1 – Mobile Kopfzeile und Sprungziele](#2026-11-23--überarbeitung-ü1--mobile-kopfzeile-und-sprungziele)
- [2026-11-20 – Arbeitspaket 3.2 – Projektfilter](#2026-11-20--arbeitspaket-32--projektfilter)
- [2026-11-20 – Arbeitspaket 3.1 – Projektkategorien vorbereiten](#2026-11-20--arbeitspaket-31--projektkategorien-vorbereiten)
- [2026-11-20 – Arbeitspaket 2.3 – Skills und Profil](#2026-11-20--arbeitspaket-23--skills-und-profil)
- [2026-11-20 – Arbeitspaket 2.2 – Homelab-Fallbeispiel](#2026-11-20--arbeitspaket-22--homelab-fallbeispiel)
- [2026-11-20 – Arbeitspaket 2.1 – PlantBuddy-Fallbeispiel](#2026-11-20--arbeitspaket-21--plantbuddy-fallbeispiel)
- [2026-11-20 – Arbeitspaket 1 – Portfolio-Grundgerüst](#2026-11-20--arbeitspaket-1--portfolio-grundgerüst)

</details>

## 2026-12-18 – Prototyp: Zoom nur mit Maus, auf Touch-Geräten 1

### Korrigiert
- **ParkPrime-Prototyp:** Der einheitliche Zoom 1,28 aus dem vorherigen Eintrag schnitt auf einem echten Handy Inhalt ab. Figma lässt am Computer einen Rand um den Prototyp, auf Touch-Geräten offenbar nicht; die Breite des Fensters entscheidet das nicht (Ursache aus der Rückmeldung vom Gerät abgeleitet, in der Prüfumgebung nicht nachprüfbar). Jetzt gilt Zoom 1 (nichts beschnitten) und nur bei Maus (`pointer: fine` und `hover: hover`) Zoom 1,28. Breite (18 rem) und Seitenverhältnis bleiben auf allen Geräten und in beiden Ausrichtungen gleich. Der Figma-Frame misst 390 × 844 px (aus der Figma-Datei gelesen), der Rahmen hat 9:19.
- Einbettungsparameter unverändert: `scaling=contain` (Frame wird ganz eingepasst), `hide-ui=1` (keine Figma-Leiste), `bg-color=100e0c` (Randfarbe wie die Seite, ein sichtbarer Rand bleibt dunkel).

### Geändert
- `css/styles.css`.

### Getestet
- Chromium: Rahmen 288 × 608 px bei 320 bis 1440 px, Hoch- und Querformat, DE/EN, kein Überlauf. Zoom 1 mit Touch-Emulation, 1,28 mit Maus bestätigt (iframe-Grösse).

### Offen
- Echter Figma-Inhalt in der Prüfumgebung nicht ladbar; Wirkung auf dem iPhone muss am Gerät bestätigt werden.

## 2026-12-18 – Sprachwähler per Tipp bedienbar, Prototyp einheitlich

### Korrigiert
- **Sprachwähler (Smartphone):** Auf dem iPhone liess sich die andere Sprache nicht wählen. Ursache: Das Menü schloss bei `focusout`, auch wenn kein anderes Element den Fokus erhielt. iOS-Safari fokussiert Links beim Tippen nicht; der Fokus geht dann ins Leere, das Menü wurde geschlossen, bevor der Tipp als Klick ankam. Jetzt schliesst das Menü nur noch, wenn der Fokus tatsächlich auf ein anderes Element ausserhalb wechselt (Tab). Tipps ausserhalb schliessen es über `pointerdown` (iOS meldet auf nicht anklickbaren Flächen kein `click` an `document`). Die Einträge sind mindestens 44 px hoch, mit `touch-action: manipulation`. Tastaturbedienung unverändert.
- **ParkPrime-Prototyp:** Breite (18 rem) und Zoom (1,28) sind jetzt auf jedem Gerät und in jeder Ausrichtung gleich. Entfernt wurden die Kopplung der Höhe an die Fensterhöhe (85 %) und der Zoom 1 unter 48 rem. Figma erhält damit überall dieselbe Einbettungsgrösse und zeigt denselben Ausschnitt. Im Querformat wird die Seite gescrollt, statt den Rahmen zu verkleinern.

### Geändert
- `js/language-switch.js`, `css/styles.css`.

### Getestet
- Chromium mit Touch-Emulation, Breiten 320, 360, 390, 430, 768, 1024, 1440 px sowie 932 × 430 und 844 × 390, Deutsch und `?lang=en`: Tippen auf den anderen Sprachwahl-Eintrag wechselt die Sprache, Menü im Fenster, kein horizontaler Überlauf, Rahmen überall 288 × 608 px, keine JavaScript-Fehler (ausser gesperrte Figma-Anfragen der Prüfumgebung).
- iOS-Verhalten (Tipp fokussiert nicht, aktives Element verliert den Fokus) in Chromium nachgestellt: alte Fassung bleibt auf Deutsch, neue wechselt.

### Offen
- Echter Figma-Inhalt in der Prüfumgebung nicht ladbar: Ob der Ausschnitt mit Zoom 1,28 auf dem Handy dem Desktop entspricht, ist auf einem echten Gerät zu bestätigen. Echtes Safari/iPhone nicht geprüft; WebKit und Firefox nicht verfügbar.

## 2026-12-18 – Mobile Ansicht: Prototyp, Sprachwähler, Formulierung

### Korrigiert
- **Sprachwähler:** Auf Smartphones (zum Beispiel 430 px Breite) stand der Knopf neben der Navigation am rechten Rand, das Menü war aber am linken Knopfrand verankert und ragte rund 25 px über den Bildschirm hinaus (Ursache: `left: 0` am Menü). Unter 48 rem richtet sich das Menü jetzt am rechten Rand der Kopfzeile aus und bleibt unabhängig von der Position des Knopfs im Fenster. Ab 48 rem unverändert.
- **ParkPrime-Prototyp:** Die Einbettung ist bewusst um den Faktor 1,28 grösser als der Rahmen und wird beschnitten, um den Rand von Figma zu verbergen. Auf schmalen Ansichten setzt Figma weniger Rand, dadurch wurde Inhalt abgeschnitten. Unter 48 rem gilt jetzt Faktor 1 (nichts beschnitten). Zusätzlich ist der Rahmen höchstens so hoch wie 85 % der Fensterhöhe, damit er im Querformat vollständig im Fenster Platz hat.
- **Formulierung:** «Dieses Portfolio wurde mit HTML, CSS und JavaScript ohne Framework umgesetzt.» (Mein Weg), samt Schlüssel und englischer Fassung in `data/i18n/en.json`.

### Geändert
- `css/styles.css`, `mein-weg.html`, `data/i18n/en.json`.

### Getestet
- Chromium, Breiten 320, 360, 390, 430, 768 und 1440 px sowie 932 × 430 (Querformat), Deutsch und `?lang=en`: Menü vollständig im Fenster, kein horizontaler Überlauf, keine JavaScript-Fehler, Menü per Tastatur (Enter) bedienbar, `?i18n=check` meldet keinen fehlenden deutschen Text.
- Prototyp-Rahmen mit Platzhalter geprüft (Grösse, Seitenverhältnis, Beschnitt).

### Offen
- Der echte Figma-Inhalt war in der Prüfumgebung nicht ladbar. Ob Faktor 1 den Prototyp auf echten Geräten vollständig zeigt, ist nicht bestätigt. Echtes iPhone und Safari sowie Firefox/WebKit für diese Änderung nicht geprüft.

## 2026-12-18 – Vollständiger Name auf der Website

### Geändert
- Statt nur des Vornamens steht überall der vollständige Name: Seitentitel, Meta- und Open-Graph-Angaben, Logo in der Kopfzeile, Überschrift der Startseite, Fusszeile, Alternativtext des Porträts, 404-Seite und README-Titel.
- `data/i18n/en.json`: Schlüssel und englische Werte gleichzeitig angepasst, damit keine Übersetzung verloren geht.

### Getestet
- Chromium, 320/768/1024/1440 px, Deutsch und `?lang=en`: kein horizontaler Überlauf, keine fehlenden Übersetzungen (`?i18n=check`), Titel im Tab korrekt. Der Name bricht bei 320 px in der Startseitenüberschrift auf zwei Zeilen, die Kopfzeile bleibt einzeilig.
- Firefox und WebKit in dieser Umgebung nicht verfügbar, nicht geprüft.

## 2026-12-18 – Repo aufgeräumt: Ordner en/ entfernt, README gekürzt

### Entfernt

- `ueber-mich.html` und `js/redirect.js` (samt Einbindung in `js/main.js`): Nichts auf der Website verlinkt die Weiterleitungsseite, und die Umleitung der Anker der einseitigen Version (`#projekte`, `#plantbuddy` usw. auf der Startseite) hatte nur noch alte, kaum geteilte Adressen als Zweck. Diese führen jetzt auf die Startseite beziehungsweise bei `ueber-mich.html` auf die Fehlerseite.
- Die ungenutzte Funktion `pageKeys` in `js/translate.js` (nirgends aufgerufen).
- Der Ordner `en/` mit vier Weiterleitungsseiten (`index.html`, `my-path.html`, `projects.html`, `hobbies.html`). Er war seit Ü35 nur noch ein Rest der früheren englischen Seiten. Vorher geprüft: Kein HTML, CSS, JS und keine Sprachdatei verweist darauf, es gibt weder Sitemap noch hreflang-Angaben.

### Geändert

- README: Der lange Abschnitt zur englischen Version ist durch eine kurze Liste «Funktionen» ersetzt, die nur Vorhandenes nennt. Die Pflege der Übersetzung steht kompakt bei «Projekte und Übersetzung pflegen». Die Dateistruktur führt `en/` nicht mehr auf.

### Warum

Der Ordner hatte keine Funktion mehr, und die README enthielt veraltete Angaben und zu viel Detail zur Sprache. Details zur Umstellung stehen im Eintrag Ü35.

### Getestet

Chromium (lokaler Server), Breiten 320, 768, 1024 und 1440 px: Start, Mein Weg, Projekte und Hobbys jeweils auf Deutsch und mit `?lang=en`. Keine fehlenden Ressourcen (kein Status ≥ 400 ausser den in der Prüfumgebung gesperrten externen Hosts Figma und GitHub), keine JS-Fehler, kein horizontaler Überlauf. `en/index.html`, `ueber-mich.html` und eine unbekannte Adresse liefern 404 (Fehlerseite). Nach dem Entfernen von `pageKeys`, `ueber-mich.html` und `js/redirect.js` wiederholt (Seiten DE/EN, Konsole ohne Fehler, `?i18n=check` funktioniert). Nicht geprüft: Firefox und WebKit (in dieser Prüfumgebung nicht installiert), Screenreader, Touch-Hardware.

### Offen

- Alte Adressen unter `/en/…` führen jetzt auf die 404-Seite. Eine Umleitung wurde bewusst nicht ergänzt: Die Adressen existierten nur kurze Zeit und wurden nirgends verlinkt.

## Überarbeitung Ü35 – Englisch über eine Sprachdatei statt eigener Seiten

### Neu

- `data/i18n/en.json`: Sprachdatei mit dem deutschen Originaltext als Schlüssel und dem englischen Text als Wert (176 Einträge). Sie gilt auch für `alt`, `aria-label`, `title`, Seitentitel, Meta-Beschreibungen und die Texte, die das JavaScript selbst erzeugt.
- `js/translate.js`: setzt die Einträge der Sprachdatei in die Seite ein und stellt bei Bedarf den deutschen Text wieder her. Fehlt ein Eintrag, bleibt der deutsche Text stehen, ohne Fehlermeldung. Mit `?i18n=check` listet die Konsole die Texte ohne Übersetzung.
- `js/early-lang.js`: blendet die Seite beim Aufruf einer englischen Adresse kurz aus, bis die Übersetzung eingesetzt ist (kein Aufblitzen des deutschen Textes). Ohne JavaScript greift es nicht.
- `js/prototype.js`: die Ladeanzeige des ParkPrime-Prototyps, jetzt direkt am vorhandenen HTML (aus `js/projects.js` herausgelöst).
- `en/index.html`, `en/my-path.html`, `en/projects.html`, `en/hobbies.html` sind nur noch kleine Weiterleitungen auf die Hauptseiten mit `?lang=en` (Anker bleibt erhalten, ohne JavaScript über `meta refresh`).

### Geändert

- Die englischen Seiten unter `en/` mit eigenem HTML entfallen. Es gibt nur noch einen Satz Seiten (Deutsch). Das HTML ist die statische Grundlage und bleibt ohne JavaScript vollständig lesbar.
- Sprache: Adresse (`?lang=en`) vor gemerkter Wahl (`localStorage`) vor Deutsch. Interne Links tragen `?lang=en` weiter, der Wechsel passiert direkt auf der Seite, Anker und Scrollposition bleiben, `html lang` (`de-CH`/`en-GB`), `og:locale` und die Adresse werden nachgeführt.
- `js/language-switch.js`: Der Sprachwähler wird mit JavaScript aufgebaut (er braucht JavaScript), Aussehen und Tastaturbedienung (Enter, Pfeiltasten, Escape) wie bisher. Die Einträge sind Links mit `?lang=…` und dem aktuellen Abschnitt.
- `js/i18n.js`: Sprachwahl, Laden der Sprachdatei, `tr()` für JavaScript-Texte. `js/github.js`: Texte, Datums- und Zahlenformat (Zürcher Zeit) werden bei jedem Sprachwechsel neu aufgebaut. `js/redirect.js`: alte Fragment-Adressen behalten `?lang=`.
- `index.html`, `mein-weg.html`, `projekte.html`, `hobbys.html`, `404.html`: Sprachwähler als leerer Platzhalter, Verweis auf `js/early-lang.js`, `hreflang="en"` zeigt auf `?lang=en`; vier Absätze mit Links tragen `data-i18n-html`. Die 404-Seite ist deutsch und wird bei Bedarf übersetzt.
- `css/styles.css`: Platzhalter für den Sprachwähler gegen Layoutverschiebung, Ausblenden bis zur Übersetzung. Die nicht mehr gebrauchte Regel `.alt-language` entfällt.
- Englische Texte nochmals durchgesehen (Bedeutung gleich der deutschen Fassung, 31 Einträge überarbeitet): «Kundenbetreuung» einheitlich «customer account management»; «Privat» als «Private», «Eigenes Projekt» als «Personal project»; Modulnamen als «WPR1 module»; «steuern» als «directed»; natürlichere Formulierungen bei Hobbys, Projekten und im GitHub-Datenschutzhinweis. Die deutschen Texte sind unverändert.

### Entfernt

- `data/projects.json`, `data/projects.en.json` und `js/projects.js`: Die Projekte standen je Sprache doppelt (JSON und HTML). Es gibt jetzt nur noch das deutsche HTML und die englischen Einträge in `en.json`.

### Warum

Mehrere HTML-Dateien für dieselbe Seite bedeuteten doppelte Pflege und die Gefahr, dass die Sprachen auseinanderlaufen. Mit einer Sprachdatei hat jeder Text genau eine deutsche und eine englische Stelle. Geteilte Links behalten die Sprache über `?lang=en`, alte englische Adressen laufen nicht ins Leere. Die Wartung ist in der README unter «Englische Version» und «Projektdaten pflegen» beschrieben.

### Getestet

Playwright mit Chromium 158, Firefox 155 und WebKit 26.6 (Linux, lokaler Server unter dem Pfad `/portfolio-page/`):

- Alle vier Seiten und die 404-Seite auf Deutsch und Englisch bei 320, 768, 1024 und 1440 px: kein horizontaler Überlauf, `html lang` korrekt, keine Konsolenfehler eigener Ressourcen (Meldungen der eingebetteten Figma-Seite und Blockaden der Prüfumgebung ausgenommen). axe-core (WCAG 2 A/AA, 2.1 A/AA) bei 1440 px: keine Verstösse in allen drei Browsern.
- Ohne JavaScript: alle Seiten deutsch und lesbar, Text identisch mit dem Stand vor dem Umbau. Mit JavaScript (Deutsch) identisch zu ohne JavaScript, ausser der Ladeanzeige des Prototyps.
- Englischer Text aller vier Seiten verglichen mit der bisherigen Fassung unter `en/`: Abweichungen nur an den oben genannten sprachlichen Änderungen. Alle sichtbaren Texte, `alt`, `aria-label`, Titel und Meta-Beschreibungen haben einen englischen Eintrag (ausser Namen, Technologien, Zahlen).
- Direktlink `projekte.html?lang=en#plantbuddy`: englisch, Anker bleibt, Projekt wird angescrollt. Sprachwechsel per Tastatur (Enter, Pfeiltasten, Escape, Fokus zurück auf den Knopf). Gemerkte Wahl wird auf anderen Seiten übernommen. Links der Navigation tragen `?lang=en`, Sprachlinks enthalten den Anker. 122 interne Links und Anker auf beiden Sprachen vorhanden.
- GitHub-Abschnitt: Datum und Uhrzeit in Zürcher Zeit, englisch (`18 December 2026, 15:33`, `%`) und deutsch (`18. Dezember 2026, 15:33`, ` %`), Neuaufbau beim Sprachwechsel. Echte GitHub-Daten in Chromium und WebKit; in Firefox liess die Prüfumgebung die Verbindung zu `api.github.com` nicht zu, dort mit nachgestellter Antwort geprüft.
- Weiterleitungen `en/index.html`, `en/my-path.html`, `en/projects.html#skillswap`, `en/hobbies.html#wandern` führen auf die Hauptseite mit `?lang=en` und Anker; ohne JavaScript über `meta refresh`.
- Sprachdatei nicht ladbar: Seite bleibt deutsch und sichtbar, keine Konsolenfehler. Teilweise Sprachdatei: fehlende Einträge bleiben deutsch, keine Fehler. 404-Seite auf Englisch.
- Layoutverschiebung beim Laden der Startseite (CLS) 0,0001.

### Offen

- Echtes Safari, Touch-Hardware und Screenreader (auch für den Sprachwechsel mit `lang`-Wechsel) nicht geprüft.
- Ohne JavaScript gibt es keine englische Fassung (Entscheid: Deutsch als statische Grundlage).
- Inhaltliche Durchsicht der englischen Texte durch den Projektinhaber.

## 2026-12-18 – Ladeanzeige des Prototyps bleibt länger sichtbar

### Korrigiert

- Die Ladeanzeige «Prototyp wird geladen …» verschwand fast sofort, danach blieb der Rahmen leer. Ursache: Das `load`-Ereignis des iframes feuert, sobald Figmas Seitengerüst geladen ist, der Prototyp selbst wird erst danach gezeichnet (`js/projects.js`).
- Der Prototyp wird jetzt erst gezeigt, wenn Figma die Nachricht `INITIAL_LOAD` oder `PRESENTED_NODE_CHANGED` sendet (Figma Embed API, `postMessage`, nur von figma.com und nur vom eigenen iframe akzeptiert). Die Anzeige bleibt mindestens 2 Sekunden sichtbar.
- Rückfall, falls keine Nachricht eintrifft: 6 Sekunden nach dem `load`-Ereignis, spätestens nach 20 Sekunden wird der iframe trotzdem gezeigt. Der Link «in Figma öffnen» bleibt immer sichtbar. Ohne JavaScript, `role="status"` und reduzierte Bewegung unverändert.

### Getestet

Chromium mit nachgebildeter Figma-Antwort, die nach 3 Sekunden `INITIAL_LOAD` sendet: Anzeige bei 0,5 s und 1,5 s sichtbar, bei 3,5 s ausgeblendet, keine JS-Fehler. Nicht geprüft: das Verhalten mit der echten Figma-Antwort (in der Prüfumgebung gesperrt), insbesondere ob die Embed-URL die Nachrichten tatsächlich sendet; der Rückfall deckt diesen Fall ab. Rückfall-Zeiten nicht einzeln gemessen.

## 2026-12-18 – Hobbys: Kontrast der Kapitelnummern

### Korrigiert

- `css/styles.css`: Die grossen Kapitelnummern 01 bis 04 auf den Hobbys-Seiten (`.chapter-number`) hatten mit `opacity: .4` nur etwa 2,8:1 Kontrast zum Hintergrund. Mit `opacity: .6` sind es etwa 4,9:1, die Darstellung bleibt zurückhaltend. Die Änderung gilt für die deutsche und die englische Seite, weil beide dasselbe CSS verwenden.

### Getestet

- axe-core in Chromium auf `hobbys.html` und `en/hobbies.html`, je bei 390 und 1440 px: vorher 4 Kontrastbefunde (`color-contrast`) pro Seite und Breite, nachher keine Befunde, keine neuen Verstösse, kein horizontaler Überlauf.

## 2026-12-18 – README: APIs und Lizenz, Porträt-Rand schmaler

### Neu

- `README.md`: Abschnitt «Externe Dienste (APIs)» (GitHub REST API, eingebetteter Figma-Prototyp, ohne API-Key, keine Schlüssel im Code) und Abschnitt «Lizenz» (© 2026 Alessandro Titolo, alle Rechte vorbehalten).

### Entfernt

- `README.md`: Abschnitt «Stand» mit «Geprüft» und «Noch offen», weil das Projekt abgeschlossen ist. Der Stand und die Prüfergebnisse stehen weiterhin in den CHANGELOG-Einträgen.

### Geändert

- `css/styles.css`: Die Maske des Porträts blendet nur noch an einem schmaleren Rand aus (seitlich 8 statt 18 %, oben 4 statt 8 %, unten ab 86 statt 70 %). Das Gesicht und das Hemd bleiben dadurch besser sichtbar, der dunkle Übergang zum Seitenhintergrund bleibt erhalten.

### Getestet

Chromium, Breiten 320, 768, 1024 und 1440 px: kein horizontaler Überlauf, Porträt in 320 und 1440 px per Screenshot geprüft. Firefox und WebKit nicht erneut ausgeführt.

## 2026-12-17 – Ungenutzte CSS-Regeln entfernt

### Korrigiert

- `css/styles.css`: Die Regeln `.button-secondary` (Umriss-Button) und `.project-jump` (Sprungzeile der Projektseite) sind entfernt. Beide Klassen kamen weder in einer HTML-Seite (Deutsch, Englisch, 404), noch in einem JavaScript-Modul oder in den Projektdaten vor. Der Button entfiel mit dem Kontaktumbau, die Sprungzeile mit Ü26. Der Kommentar bei `.hero-actions` beschreibt nun den tatsächlichen Stand.
- `README.md`: Einrückung der Zeile `404.html` in der Dateistruktur angeglichen.

### Warum

Tote Regeln erschweren das Verständnis des Stylesheets. Die Klassen `language-0` bis `language-3` bleiben, weil `js/github.js` sie dynamisch erzeugt.

### Getestet

Automatischer Abgleich aller Klassen in `css/styles.css` mit HTML, JavaScript und JSON: danach keine ungenutzte Klasse mehr (ausser den dynamisch erzeugten). Alle neun Seiten (Deutsch, Englisch, 404) bei 320, 768, 1024 und 1440 px mit und ohne JavaScript in Chromium: kein horizontaler Überlauf, keine eigenen Konsolenfehler oder fehlenden Ressourcen (lokal fehlen nur die Figma-Anfragen und bei `404.html` die absoluten Pfade, die erst unter GitHub Pages greifen). Axe-core auf allen acht Inhaltsseiten bei 390 und 1440 px: nur die bereits dokumentierten aria-versteckten Kapitelnummern. Deutsche und englische Seiten haben gleiche Struktur (Überschriften, Bilder, Links, Projektdetails). Tastaturdurchlauf: überall sichtbarer Fokus. 200 % Schriftgrösse ohne Überlauf.

### Offen

Safari, Touch-Hardware und Screenreader bleiben ungeprüft. Firefox und WebKit wurden in dieser Prüfung nicht neu ausgeführt.

## 2026-12-17 – Kontaktbereich: Adresse als Link im Teaser-Stil

### Geändert

- `index.html`, `en/index.html`, `css/styles.css`: Im Kontaktabschnitt der Startseite entfallen der Button «E-Mail schreiben» bzw. «Write an email» und die lose darunterstehende Adresse. Stattdessen steht unter dem Text eine Zeile im Stil der Teaser (goldene Linie, kleine Beschriftung «E-Mail» bzw. «Email», Adresse in Serifenschrift mit goldenem Pfeil). Die Adresse ist selbst der `mailto:`-Link und dadurch anklickbar. Es werden nur bestehende Farben und Schriften verwendet.

### Warum

Der Button wirkte für einen einzelnen Kontaktweg zu laut, und die Adresse darunter war unklickbar und beiläufig. Drei Alternativen (Textlink, Button neben Adresse, umrandete Zeile) wurden verglichen.

### Getestet

Deutsche und englische Startseite bei 320, 390, 768 und 1440 px in Chromium und Firefox: kein horizontaler Überlauf, keine Konsolenfehler, Link `mailto:titoa1@bfh.ch` vorhanden, Darstellung bei 390 und 1440 px angesehen. Nicht geprüft: WebKit (in der Prüfumgebung nicht lauffähig), Safari, Screenreader, echte Touch-Hardware.

## 2026-12-17 – GitHub-Anbindung: Uhrzeit bei «Letzte Änderung»

**Geändert**
- `js/github.js`: Bei «Letzte Änderung» steht neben dem Datum neu die Uhrzeit, z. B. «17. Dezember 2026, 17:10» (englisch: «17 December 2026, 17:10»).

**Warum**
- Datum allein sagt bei mehreren Änderungen am selben Tag wenig. Die Zeit wird fest in Schweizer Zeit (Europe/Zurich) angezeigt, damit alle Besuchenden dieselbe Angabe sehen und sie zur Schweizer Ausrichtung der Seite passt. Datum und Zeit werden getrennt formatiert, damit kein sprachabhängiges Bindewort («um», «at») eingefügt wird.

**Getestet**
- Chromium, 390 und 1440 px, deutsche und englische Seite: Anzeige, Umbruch, kein horizontaler Überlauf, keine Konsolenfehler (siehe PR).

## 2026-12-17 – Sprachbalken: deutlicher unterscheidbare Farben

### Geändert

- `css/styles.css`: Die Segmente des Sprachbalkens im Abschnitt «Quellcode auf GitHub» waren Abstufungen von Gold und Grau und kaum zu unterscheiden. Sie verwenden jetzt Gold (bestehender Akzent), gedämpftes Terrakotta, Salbeigrün und Flieder. Die Legende mit Prozentwerten bleibt, die Sprachen sind also nicht nur über die Farbe erkennbar.

### Getestet

Kontrast der Farben gegen die Seitenhintergründe (`#100e0c`, `#191511`): mindestens 4,9:1. Darstellung mit simulierter GitHub-Antwort auf der deutschen und der englischen Seite im Browser angesehen (Chromium).

## 2026-12-17 – Ladeanzeige für den ParkPrime-Prototyp

### Korrigiert

- Der eingebettete Figma-Prototyp war beim Laden einige Sekunden komplett weiss, ohne dass erkennbar war, dass er lädt. Ursache: Der iframe ist bis zum Laden weiss. Jetzt bleibt er bis zum `load`-Ereignis unsichtbar, im dunklen Rahmen steht der Hinweis «Prototyp wird geladen …» bzw. «Loading prototype …» (`js/projects.js`, `js/i18n.js`, `css/styles.css`). Danach blendet der Prototyp ein.
- Lädt er nach 15 Sekunden noch nicht, wird der iframe trotzdem gezeigt. Der Link «in Figma öffnen» unter dem Rahmen ist immer sichtbar.
- Ohne JavaScript bleibt der iframe unverändert sichtbar. Bei reduzierter Bewegung gibt es weder Pulsieren noch Einblenden.

### Getestet

Chromium mit künstlich verzögerter Antwort von `embed.figma.com`: Hinweis sichtbar und iframe unsichtbar während des Ladens, danach Hinweis entfernt und iframe sichtbar, auf Deutsch und Englisch. Ohne JavaScript unverändert, bei reduzierter Bewegung keine Animation. Nicht geprüft: das Verhalten mit der echten Figma-Antwort im Browser (in der Prüfumgebung gesperrt).

### Offen

Die Seite enthält den iframe zuerst im statischen HTML, JavaScript ersetzt ihn danach durch die dynamisch erzeugte Version. Die Ladeanzeige gilt für die dynamische Version (kurz nach dem Seitenaufruf).

## Überarbeitung Ü34 – Englische Version mit Sprachwähler

### Neu

- Englische Fassung aller vier Seiten im Ordner `en/` (`index.html`, `my-path.html`, `projects.html`, `hobbies.html`), mit denselben Ids und Abschnitten wie die deutschen Seiten. Dadurch bleiben Ankerlinks wie `projects.html#plantbuddy` und der Sprachwechsel auf denselben Abschnitt möglich.
- `data/projects.en.json`: englische Projektdaten mit derselben Struktur wie `data/projects.json`.
- Sprachwähler oben rechts neben der Navigation. Ohne JavaScript sind es zwei Links (DE, EN), mit JavaScript ein kleines Auswahlmenü (`js/language-switch.js`). Die Einträge sind echte Links auf die andere Sprachfassung. Das Menü ist per Tastatur bedienbar (Enter, Pfeiltasten, Escape) und ein Wechsel behält den Abschnitt (`#...`) bei.
- `js/i18n.js`: Sprache der Seite (aus dem `lang`-Attribut) und die Texte, die das JavaScript selbst erzeugt.
- Auf allen Seiten `hreflang`-Verweise (de-CH, en, x-default), `og:locale:alternate` und je Sprache eigene `canonical`-Adresse.

### Geändert

- `js/projects.js`, `js/github.js`: Datei, Seitenname, Beschriftungen, Bildpfade (englische Seiten liegen in `en/`), Datums- und Zahlenformat (`en-GB`) richten sich nach der Sprache der Seite.
- `js/redirect.js`: Die Umleitung alter Adressen gilt nur für die deutschen Seiten.
- `404.html`: Text zweisprachig (Deutsch und Englisch) in einer Datei, mit Button zur englischen Startseite.
- Alle deutschen Seiten: Kopfbereich um den Sprachwähler ergänzt (`css/styles.css`).

### Warum

Die Sprache steckt in der Adresse. Ein geteilter Link zeigt deshalb dieselbe Sprache, die Seiten funktionieren ohne JavaScript, und es braucht weder Build-Schritt noch Framework. Es gibt keine automatische Weiterleitung nach Browsersprache. Die Übersetzung gibt Bedeutung und Ich-Form der deutschen Texte wieder, ohne neue Aussagen; Eigennamen und Technologien bleiben unverändert, schweizerische Bezeichnungen stehen bei der ersten Erwähnung zusätzlich im Original (Wirtschaftsmittelschule, Berufsmaturität, Rekrutenschule). Nach einer ersten Rückmeldung wurden holprige Formulierungen sprachlich geglättet (Satzbau, Kommasetzung, Wortwahl), ohne die Bedeutung zu verändern.

### Getestet

Chromium (Playwright, lokaler Server): alle vier englischen und deutschen Seiten bei 320, 768, 1024 und 1440 px ohne horizontalen Überlauf, alle Bilder geladen, keine Konsolenfehler eigener Ressourcen. Sprachwähler: Öffnen mit Enter, Fokus auf den ersten Eintrag, Escape schliesst und gibt den Fokus zurück, Wechsel behält `#plantbuddy`. Englische Projektseite mit JavaScript (sieben Projekte, englische Beschriftungen) und ohne JavaScript (statisches HTML, zwei Sprachlinks). Interne Links, Anker und Bildpfade aller Seiten, keine doppelten Ids, ein `h1` je Seite. Die Struktur der beiden JSON-Dateien stimmt überein, der Text im englischen HTML stimmt mit der englischen JSON-Datei überein. Menü bei 320 px und 1440 px sowie die 404-Seite als Screenshot angesehen.

### Offen

- Firefox, WebKit, echtes Safari und Screenreader für die englische Version und den Sprachwähler nicht geprüft (in der Prüfumgebung nicht verfügbar).
- Die Anzeige der Sprachanteile von GitHub auf der englischen Seite konnte hier nicht geprüft werden (die Prüfumgebung erreicht `api.github.com` nicht).
- Inhaltliche Durchsicht der englischen Texte durch den Projektinhaber.
- Projekte stehen jetzt je Sprache zweimal (JSON und HTML), bei Änderungen sind vier Stellen anzupassen.

## 2026-12-17 – Skills-Übersicht (Matrix) entfernt

### Entfernt
Die Übersicht «Skills in Projekten und Beruf» auf `mein-weg.html` entfällt ersatzlos, samt `js/skill-matrix.js`, den zugehörigen CSS-Regeln, dem Aufruf in `js/main.js` und den nur dafür gepflegten Daten in `data/projects.json` (Feld `skills` je Projekt und Block `kontexte`). Die Skill-Gruppen mit ihren Tags und Projektlinks auf derselben Seite bleiben unverändert. Der Hilfsstil `visually-hidden` bleibt, er wird für die Überschrift «Werdegang» gebraucht.

### Warum
Die Übersicht wiederholte, was die Skill-Bereiche darüber bereits zeigen, und störte den Lesefluss auf «Mein Weg». Entscheid des Projektinhabers. Die Einträge zu Ü31 und den späteren Anpassungen der Übersicht bleiben als Historie bestehen.

### Getestet
Chromium (Playwright, lokaler Server): alle vier Seiten bei 390 und 1440 px, mit und ohne JavaScript. Kein horizontaler Überlauf, keine Konsolenfehler, keine fehlenden Dateien (Meldungen von GitHub-API und Figma im Testaufbau ausgenommen). Auf `mein-weg.html` ist keine Übersicht mehr vorhanden, die fünf Skill-Bereiche bleiben. `projekte.html` zeigt weiterhin alle sieben Projekte aus `data/projects.json`. HTML der vier Seiten mit dem Nu Html Checker ohne Meldungen. `projects.json` ist gültiges JSON.

## 2026-12-17 – Eigene 404-Seite

### Neu
`404.html` im Stammverzeichnis: Bei einer Adresse, die es unter `/portfolio-page/` nicht gibt, zeigt GitHub Pages diese Seite statt der grauen Standardseite. Sie hat dieselbe Kopfzeile, Fusszeile und Gestaltung wie die übrigen Seiten, den Titel «Seite nicht gefunden», einen kurzen Satz und den Button «Zur Startseite». Sie ist für Suchmaschinen ausgeblendet (`noindex`).

### Warum
Besuchende mit einem veralteten oder falsch getippten Link kommen so mit einem Klick zurück. Die Seite wird unter beliebigen Adressen ausgeliefert, deshalb verwendet sie absolute Pfade (`/portfolio-page/...`) für Stil, Skript, Bilder und Links. Das ist die einzige Stelle mit absoluten Pfaden.

### Getestet
Chromium (Playwright, lokaler Server unter dem Pfad `/portfolio-page/`): Seite bei 390 und 1440 px, kein horizontaler Überlauf, Stil, Navigation und Button funktionieren. HTML mit dem Nu Html Checker ohne Meldungen. Nach dem Veröffentlichen mit einer absichtlich falschen Adresse zu prüfen.

## 2026-12-17 – Prüfung in Firefox und WebKit

### Geprüft
Playwright mit Firefox 155 und WebKit 26.6 (beide unter Linux, lokaler Server): alle vier Seiten bei 320, 375, 768, 1024, 1440 und 1920 px, mit und ohne JavaScript. Kein horizontaler Überlauf, keine Konsolenfehler eigener Ressourcen. Das aus `data/projects.json` gebaute DOM ist in beiden Browsern identisch mit dem statischen HTML. Die Skills-Übersicht erscheint (48 Zeilen, 9 Spalten), Projektdetails lassen sich per Enter öffnen, der Zeitstrahl füllt sich bis zum letzten Schritt, das Porträt mit Maske wird korrekt dargestellt. axe-core: in beiden Browsern keine Verstösse ausser den bekannten dekorativen Kapitelnummern auf `hobbys.html`. Die GitHub-Sprachanteile erscheinen in WebKit.

### Einschränkungen
- In Firefox wurde die GitHub-Abfrage in der Prüfumgebung wegen eines nicht vertrauten Zertifikats des Umgebungs-Proxys abgelehnt (`SEC_ERROR_UNKNOWN_ISSUER`). Das betrifft nur die Prüfumgebung. Dabei bestätigte sich der Rückfall: Hinweis erscheint, statische Angabe bleibt.
- WebKit unter Linux ist nicht dasselbe wie Safari auf iOS oder macOS. Safari und echte Touch-Geräte bleiben zu prüfen.
- Figma-Prototyp und Showroom wurden hier ohne Figma-Inhalt geprüft (Figma blockiert).

## 2026-12-17 – ParkPrime-Prototyp: Startbildschirm festgelegt

### Geändert
Die Einbettung des Figma-Prototyps hat jetzt den Startpunkt `node-id=6-3` und `starting-point-node-id=6:3`. Es ist derselbe Einstieg, den der Showroom-Beitrag zu ParkPrime mit «ParkPrime testen» verwendet (Referenzfahrt). Vorher fehlte die Angabe, und Figma wählte den Startbildschirm selbst.

### Geprüft
Cloud-Browser (Chromium): Der Showroom-Link ist erreichbar, der Beitrag passt inhaltlich zur Projektbeschreibung (Parkhäuser und Park-and-Ride in Bern, Figma-Prototyp, Python-Notebook als Proof of Concept). Der Prototyp ist ohne Anmeldung öffentlich abrufbar. Die Prototyp-Ansicht blieb dort beim Laden bei rund 99 % stehen (Cloud-Browser ohne Grafikbeschleunigung), der Startbildschirm konnte deshalb nicht gesehen werden.

### Offen
Startbildschirm und Schärfe im echten Browser prüfen. Der Startpunkt lässt sich in `data/projects.json` und `projekte.html` an einer Stelle zurücknehmen.

## Überarbeitung Ü33 – Gesamtprüfung

### Korrigiert

- `mein-weg.html`: Der Zeitstrahl begann direkt mit Überschriften der Ebene 3 unter der Seitenüberschrift. Ein ausgeblendeter Titel «Werdegang» (Ebene 2) schliesst die Lücke in der Gliederung, optisch ändert sich nichts.
- `projekte.html`: Der Tastaturfokus im eingebetteten ParkPrime-Prototyp war nicht sichtbar, weil der Rahmen vom beschnittenen Bildschirmbereich abgeschnitten wurde. Der Fokusrahmen sitzt jetzt am äusseren Bereich.
- Kommentar in `js/skill-matrix.js` genauer formuliert.

### Geprüft

Chromium (Playwright, lokaler Server): alle Seiten bei 320, 375, 600, 767, 768, 1023, 1024, 1100, 1440 und 1920 px, mit und ohne JavaScript, kein horizontaler Überlauf, keine Konsolenfehler eigener Ressourcen. 200 % Schriftgrösse ohne Überlauf, auch bei der Skills-Übersicht. Alle internen Links, Anker und Bildpfade vorhanden, keine doppelten Ids, ein `h1` je Seite, alle externen Links mit `rel="noopener noreferrer"`, alle Bildmasse im HTML und in `data/projects.json` stimmen mit den Dateien überein, keine unbenutzten Bilder. Automatische Prüfung mit axe-core (WCAG 2 A/AA, Best Practices) auf Start, Projekte, Mein Weg und Hobbys bei 390 und 1440 px: keine Verstösse ausser den beiden oben genannten und den grossen, aria-versteckten Kapitelnummern auf `hobbys.html` (bewusst abgeschwächte Dekoration). Tastaturbedienung: Sprunglink, Navigation, Projektdetails mit Enter und Leertaste, sichtbarer Fokus. Reduzierte Bewegung: Zeitstrahl bleibt gefüllt, keine Scrollsteuerung. Rechtschreibung: kein ß, Texte der Seiten gelesen. HTML aller fünf Seiten und `css/styles.css` mit dem Nu Html Checker: keine Meldungen (geprüft wird das statische HTML, nicht der per JavaScript erzeugte Inhalt).

### Nicht geprüft

~~Firefox, WebKit~~ (erledigt, siehe «Prüfung in Firefox und WebKit»), Safari, echte Touch-Geräte, Screenreader, die Figma-Einbettung im echten Browser (in der Prüfumgebung gesperrt) und ~~der Showroom-Link~~ (erreichbar, siehe «ParkPrime-Prototyp: Startbildschirm festgelegt»).

### Bestätigt

Die Angabe «im Wallis» im Hobbytext Wandern stammt vom Projektinhaber (Rückmeldung zu den Hobbytexten). Sie fehlte nur in der Aufzählung des Eintrags «Hobbytexte ausgebaut» und bleibt unverändert.

### Offen

Die Prüfung auf echten Geräten steht noch aus.

## 2026-12-17 – PlantBuddy-Technologien, Angaben bestätigt

### Neu

PlantBuddy zeigt die Technologien «UML-Diagramme» und «Figma» (Angabe des Projektinhabers), in `projekte.html` und in `data/projects.json`. In der Skills-Übersicht erscheint Figma damit auch bei PlantBuddy.

### Bestätigt

Der Projektinhaber hat bestätigt: Java und Fabric bei Portal Islands stimmen, bei Dashboard und Escape the Tide fehlen keine Technologien, die Studienbezeichnung «Digital Business & AI» ist richtig, der Zeitstrahl bleibt ohne Jahrangaben. Damit sind die entsprechenden «Offen»-Hinweise in früheren Einträgen erledigt.

### Getestet

Chromium (Playwright, lokaler Server): Das aus der JSON-Datei gebaute DOM von `projekte.html` ist identisch mit dem statischen HTML, kein Überlauf bei 320 bis 1440 px.

## 2026-12-17 – GitHub-Anbindung: immer der aktuelle Stand

### Geändert

Der Zwischenspeicher von einer Stunde (Ü32) entfällt. Bei jedem Aufruf des Abschnitts wird der aktuelle Stand bei GitHub erfragt. Der Browser fragt dafür mit seinem gespeicherten Stand nach (`cache: 'no-cache'`, ETag), unveränderte Daten kommen als kurze Antwort 304 zurück und zählen nicht zum Abruflimit der öffentlichen Schnittstelle. Zusätzlich wird die Anzeige erneuert, wenn man nach mehr als einer Minute zum Tab zurückkehrt. Im Hintergrund wird nichts abgefragt. Der Datenschutzhinweis im Abschnitt ist angepasst. Bei einem Fehler bleibt die bisherige Anzeige stehen.

### Warum

Die Aufteilung soll so aktuell wie möglich sein. Eine Anzeige in Echtzeit (laufendes Abfragen oder Push) wäre für ein Portfolio unverhältnismässig und gäbe mehr Daten an GitHub weiter. Grenze: GitHub berechnet die Sprachanteile nach einem Push selbst und kann sie mit etwas Verzögerung aktualisieren.

### Getestet

Chromium (Playwright, lokaler Server): Erstladen 2 Abrufe, nach 61 s und Tab-Rückkehr erneut 2, bei erneutem Wechsel unter einer Minute keine. 403 simuliert: Hinweis erscheint, Anzeige bleibt.

## 2026-12-17 – Skills-Übersicht: Beruf, weitere Zuordnungen, Dashboard-Link

### Neu

Die Übersicht auf `mein-weg.html` heisst jetzt «Skills in Projekten und Beruf» und hat eine Spalte «Beruf» (Kundenbetreuung bei der Informaticon AG). Neue Zuordnungen nach Angaben des Projektinhabers: Präsentationen (PlantBuddy, SkillSwap, ParkPrime, Beruf), Agile Methoden (PlantBuddy, ParkPrime, Beruf), UML-Diagramme (PlantBuddy, ParkPrime), SQL, Git und GitHub (SkillSwap). Die Skills der Gruppe «Business und Kundenbetreuung» sowie Projektorganisation und Events sind dem Beruf zugeordnet, wie es der Text im Abschnitt beschreibt. Die Daten stehen in `data/projects.json` (neues Feld `kontexte`).

### Geändert

Die Tabelle erscheint erst ab 64 rem (vorher 48 rem), darunter bleibt die Liste, weil bei 768 px acht Spalten zu eng waren und Wörter mitten im Wort umbrachen. Spaltenbreiten sind fest, die Spaltenköpfe kleiner. Bei «Softwareentwicklung und Design» führt jetzt auch ein Link zum Dashboard, die Links stehen in der Reihenfolge der Projekte.

### Getestet

Chromium (Playwright, lokaler Server): `mein-weg.html` bei 320, 768, 1023, 1024, 1100 und 1440 px, kein Überlauf, keine Konsolenfehler. Spaltenköpfe brechen ab 1024 px nur noch an Leerzeichen um. Sichtprüfung der Screenshots bei 768, 1024 und 1440 px.

## Überarbeitung Ü32 – GitHub-Anbindung auf der Projektseite

### Neu

Am Ende von `projekte.html` steht der Abschnitt «Quellcode auf GitHub» mit Link zum öffentlichen Repository `titoa123/portfolio-page`, der Aufteilung der Programmiersprachen (Balken und Liste mit Anteilen nach Codemenge) und dem Datum der letzten Änderung (`js/github.js`). Die Repository-Liste im HTML enthält nur dieses eine Repository, weil es mein einziges öffentliches ist. Es gibt keine automatische Suche nach weiteren Repositories, private Repositories sind nicht eingebunden, es werden keine Zugangsdaten verwendet.

### Datenschutz

Der Abruf bei `api.github.com` startet erst, wenn der Abschnitt sichtbar wird. Er läuft ohne Cookies, ohne Zugangsdaten und ohne Referrer. GitHub sieht dabei die IP-Adresse der Besucherin oder des Besuchers. Darauf weist der Abschnitt selbst hin. ~~Das Ergebnis wird eine Stunde in `sessionStorage` zwischengespeichert, damit nicht bei jedem Aufruf neu abgefragt wird.~~ Seither wird immer der aktuelle Stand abgefragt, siehe «GitHub-Anbindung: immer der aktuelle Stand». Die öffentliche Schnittstelle erlaubt ohne Anmeldung nur 60 Abfragen pro Stunde und IP-Adresse, unveränderte Antworten (304) zählen nicht dazu.

### Rückfall

Antwortet GitHub nicht (Fehler, Ratenlimit, offline) oder ist JavaScript aus, bleibt die statische Angabe «Geschrieben in HTML, CSS und JavaScript.» stehen. Bei einem Fehler erscheint zusätzlich ein kurzer Hinweis.

### Getestet

Chromium (Playwright, lokaler Server): echte Abfrage liefert HTML 61.8 %, CSS 32.4 %, JavaScript 5.8 % und das Änderungsdatum. Antwort 403 simuliert: Hinweis erscheint, statische Angabe bleibt. Ohne JavaScript bleibt die statische Angabe. Bei 320, 375, 600, 767, 768, 1024, 1440 und 1920 px kein horizontaler Überlauf, Sichtprüfung bei 390 und 1440 px. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

## Überarbeitung Ü31 – Skills in meinen Projekten (Matrix)

### Neu

Auf `mein-weg.html` zeigt ein Abschnitt unter «Skills» eine Übersicht, in welchen Projekten ich welchen Skill angewendet habe (`js/skill-matrix.js`). Die Skill-Gruppen und Namen stammen aus den vorhandenen Skill-Tags im HTML, die Zuordnung zu Projekten aus `data/projects.json` (Technologien der Projekte und das neue Feld `skills`). Es gibt keine Bibliothek und keine Prozentwerte, nur Zuordnungen, die in den Projekttexten belegt sind. Ab ~~48 rem~~ (seither 64 rem, siehe «Skills-Übersicht: Beruf, weitere Zuordnungen, Dashboard-Link») ist es eine Tabelle mit Projekten als Spalten (Kopfzeile bleibt beim Scrollen sichtbar), auf dem Handy eine Liste mit den Projektnamen pro Skill, ohne Scrollleiste.

### Belegte Zuordnungen

Technologien aus der Projektkarte (z. B. Java und Fabric bei Portal Islands, Vue 3 und TypeScript bei SkillSwap und Dashboard). Zusätzlich aus den Projekttexten: Teamarbeit (PlantBuddy, SkillSwap, ParkPrime, jeweils Teamarbeit im Studium), Projektauftrag, Systemziele, Grobanforderungen, Business Model und Pitching bei PlantBuddy, User Stories, MVP-Scope und Prototyping bei ParkPrime, Virtualisierung, LXC-Container und Gameserver beim Homelab, Strapi bei Dashboard («Strapi 5»). Skills ohne klaren Projektbeleg erscheinen nicht in der Übersicht. ~~Dazu gehörten z. B. Agile Methoden, UML-Diagramme, SQL, Git, Präsentationen und Beruf.~~ Sie sind seither zugeordnet, siehe «Skills-Übersicht: Beruf, weitere Zuordnungen, Dashboard-Link».

### Geändert

Ohne JavaScript bleibt der Abschnitt ausgeblendet. Die Projektlinks bei den einzelnen Skills ersetzen ihn dann wie bisher. Ein `visually-hidden`-Hilfsstil für Text nur für Hilfstechnik wurde ergänzt.

### Getestet

Chromium (Playwright, lokaler Server): `mein-weg.html` bei 320, 375, 600, 767, 768, 1024, 1440 und 1920 px, mit und ohne JavaScript: kein horizontaler Überlauf, keine Konsolenfehler. Sichtprüfung der Screenshots bei 390 und 1440 px. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

### Offen

~~Die Skill-Links im Abschnitt «Softwareentwicklung und Design» nennen das Dashboard nicht, obwohl es dort Technologien nutzt. Die Übersicht führt es auf.~~ Erledigt: Der Link zum Dashboard ist ergänzt (siehe «Skills-Übersicht: Beruf, weitere Zuordnungen, Dashboard-Link»).

## Überarbeitung Ü30 – Projektdaten aus JSON-Datei

### Neu

Die sieben Projekte stehen in `data/projects.json` (Nummer, Art, Name, Text, Technologien, Bild mit Massen und Alternativtext, Prototyp, Projektdetails, Auswahl für die Startseite). Das Modul `js/projects.js` lädt die Datei und baut daraus die Projektliste auf `projekte.html` und die drei Projektbilder in der Auswahl auf `index.html`. Ein kleiner Helfer (`js/dom.js`) erzeugt die Elemente, Texte werden dabei immer als Text eingefügt.

### Geändert

Das HTML enthält denselben Inhalt weiterhin statisch. Es dient als Rückfall: Ohne JavaScript oder wenn die Datei nicht lädt, bleiben die Seiten vollständig lesbar. Beim Austausch bleiben bereits aufgeklappte Projektdetails offen.

### Warum

Die Projektdaten haben so eine zentrale Quelle, die auch für weitere Funktionen (Skills-Übersicht) genutzt wird. Eine Lösung ohne Doppelung würde einen Build-Schritt brauchen, der für dieses Projekt ausgeschlossen ist. Deshalb gilt: Wer ein Projekt ändert, passt `data/projects.json` und das statische HTML an. Dass beide denselben Stand haben, wurde im Test geprüft.

### Getestet

Chromium (Playwright, lokaler Server): Das aus der JSON-Datei gebaute DOM von `projekte.html` und der Startseiten-Auswahl ist mit dem statischen HTML identisch (Elemente, Attribute und Texte verglichen). Datei nicht erreichbar (404 simuliert): alle sieben Projekte bleiben stehen. Ohne JavaScript unverändert. Direktlinks `projekte.html#skillswap` springen zum Projekt. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

### Offen

Die Pflege an zwei Stellen (JSON und HTML), siehe «Warum».

## Überarbeitung Ü29 – JavaScript in Module aufgeteilt

### Geändert

`js/main.js` enthielt Jahresanzeige, Umleitung alter Adressen und Zeitstrahl in einer Datei. Jede Aufgabe steht jetzt in einem eigenen ES-Modul (`footer.js`, `redirect.js`, `timeline.js`). `main.js` bindet sie nur noch ein und startet sie. Jedes Modul prüft selbst, ob die nötigen Elemente auf der Seite vorhanden sind. Das Verhalten ist unverändert, der Code der Funktionen wurde nur in Funktionen verpackt.

### Warum

Kleinere Dateien mit einer Aufgabe sind leichter zu lesen, zu erklären und zu ändern. Die folgenden Pakete (Projektdaten, Skills, GitHub) bekommen ebenfalls je ein Modul.

### Getestet

Chromium (Playwright, lokaler Server): alle vier Seiten bei 320, 768, 1024 und 1440 px, mit und ohne JavaScript, keine Konsolenfehler. Jahr im Footer, Zeitstrahl-Füllung und Umleitung `index.html#plantbuddy` funktionieren wie zuvor. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

## 2026-12-17 – Startseite: Porträt im Hero

### Neu

Das Hero der Startseite zeigt das vom Projektinhaber gelieferte Foto (`assets/seiten/portrait.webp`, 1200×1500 px, 4:5, WebP, ca. 144 KB). Zuschnitt aus dem Querformat-Original mit dem Gesicht in der Mitte, Metadaten (EXIF) sind nicht enthalten. Die Ränder blenden per CSS-Maske weich in den dunklen Seitenhintergrund aus (kein Rechteck). Der Projektinhaber hat die Veröffentlichung bestätigt.

### Geändert

Das Foto steht links, der Text rechts. Auf dem Handy steht das Foto über dem Text (höchstens 28 rem breit). Breite und Höhe sind gesetzt und das Seitenverhältnis fest (4:5), dadurch keine Layoutverschiebung. Alternativtext: sachliche Beschreibung des Fotos.

### Entfernt

`assets/seiten/start.webp` (Computergrafik): nur noch an dieser Stelle verwendet, deshalb gelöscht. Sie bleibt in der Git-Historie.

### Getestet

Chromium (Playwright, lokaler Server): 320, 390, 768, 1024, 1440 und 1920 px, mit und ohne JavaScript: kein horizontaler Überlauf, Bild lädt (1200 px intrinsisch), keine Konsolenfehler oder Fehlerantworten. Sichtprüfung der Screenshots bei 320, 390, 768 und 1440 px. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft. Die Layoutverschiebung wurde nicht gemessen, sie ist durch Breite, Höhe und `aspect-ratio` ausgeschlossen.

## 2026-12-17 – Hobbytexte ausgebaut

### Geändert

Die vier Kapitel auf `hobbys.html` haben erweiterte Texte aus Angaben des Projektinhabers: Wandern (Berner Oberland, Graubünden, Biwakieren), Reisen (unterschiedliche Länder, Kulturen, Essen), Leichtathletik (Nachwuchs LV Thun, Sprint über 100 m und 200 m in der Jugend, heute Joggen) und Technik (Homelab seit 2025, Dashboard, Portal Islands, Escape the Tide, mit Links auf die Projekte; Angaben aus den Projekttexten). Die Texte sind auf Wunsch des Projektinhabers flüssiger formuliert, Inhalte unverändert. Der Startseiten-Teaser «In meiner Freizeit bin ich gern unterwegs und beschäftige mich privat mit Technik.» passt weiterhin und bleibt unverändert.

### Getestet

Chromium (Playwright, lokaler Server): hobbys.html bei 320, 768, 1024 und 1440 px, mit und ohne JavaScript: kein horizontaler Überlauf, alle Bilder geladen, keine Konsolenfehler, Sichtprüfung bei 1440 px. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

## 2026-12-17 – Hobby Technik mit Bild, Hobby-Teaser persönlicher

### Neu

Das Kapitel «Technik» auf `hobbys.html` hat ein Bild (`assets/seiten/technik.webp`, 900×669 px, WebP, ca. 52 KB, Rand im Ton des Seitenhintergrunds). Es ist das vom Projektinhaber gelieferte Motiv, aus dem PNG in WebP umgewandelt.

### Geändert

Der Hobby-Teaser auf der Startseite zählt nicht mehr alle Hobbys auf, sondern lautet: «In meiner Freizeit bin ich gern unterwegs und beschäftige mich privat mit Technik.» Belegt sind Wandern und Reisen («unterwegs») und der private Technikbereich auf der Hobbyseite. Die Leichtathletik ist dort als früher beschrieben und bleibt deshalb ungenannt.

### Getestet

Chromium (Playwright, lokaler Server): index.html und hobbys.html bei 320, 768, 1024 und 1440 px, mit und ohne JavaScript: kein horizontaler Überlauf, alle Bilder geladen, keine Konsolenfehler, Sichtprüfung des Kapitels Technik bei 1440 px. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

## 2026-12-17 – Startseite: Projekte und Teaser (Konzept C3)

### Neu

Abschnitt «Projekte» mit drei Projektbildern (Portal Islands, Dashboard, Homelab, je mit Link auf die Projektseite) und dem Link «Alle Projekte».

### Geändert

Der Hero hat nur noch einen Button («Projekte entdecken»). Der Abschnitt «Mehr über mich» mit drei Teasern entfällt, stattdessen stehen die Teaser «Mein Weg» und «Hobbys» nebeneinander (Projekte sind jetzt eigener Abschnitt). Der Kontaktabschnitt hat die abgesetzte Hintergrundfarbe. Hero-Bild und Hero-Höhe bleiben, das Foto folgt später.

### Warum

Doppelungen der Navigation vermeiden: Der Header bleibt die Navigation, die Startseite zeigt Arbeit statt einer zweiten Linkliste. Konzept nach Entwürfen des Projektinhabers gewählt.

### Getestet

Chromium (Playwright, lokaler Server): Breiten 320, 768, 1024 und 1440 px, mit und ohne JavaScript, kein horizontaler Überlauf, alle Bilder geladen, keine Konsolenfehler und keine fehlenden Ressourcen. Links der Projektbilder und Teaser auf vorhandene Ziele geprüft, Sichtprüfung bei 320 und 1440 px. Firefox, WebKit, Screenreader und echte Touch-Geräte nicht geprüft.

## 2026-12-17 – Skills: Bemerkung als Unterüberschrift

### Geändert

Die Bemerkung «Werkzeuge und Themen aus Beruf, Studium und eigenen Projekten.» steht als kleine Unterüberschrift direkt unter «Skills» (statt in der rechten Spalte). Sichtprüfung bei 1440 und 390 px nach Entwurf des Projektinhabers.

## 2026-12-17 – ParkPrime-Prototyp scharf, Rahmen als Handy-Blende

### Korrigiert

Der Prototyp war unscharf, weil die Einbettung per CSS-`transform: scale` vergrössert wurde (Pixelbild wird hochskaliert). Jetzt ist der `iframe` echt um den Faktor `--prototype-zoom` (1.28) grösser und wird zentriert vom Rahmen beschnitten, Figma rendert ihn in der grösseren Fläche scharf. Der Rahmen ist eine schmale schwarze Handy-Blende (0.4 rem, stark gerundet) direkt um den Bildschirm.

### Offen

Wegen gesperrter Figma-Hosts in der Prüfumgebung nur die Geometrie geprüft (Rahmen 288×608 px bei 1440 px, kein Überlauf bei 320 px). Schärfe und Randabstand im echten Browser kontrollieren, der Zoom lässt sich an einer Stelle ändern.

## 2026-12-17 – Kontakt in der Fusszeile, Kontakttext

### Neu

Die Fusszeile aller Seiten hat einen Link «Kontakt» zum Kontaktabschnitt auf der Startseite (`index.html#kontakt`).

### Geändert

Der Kontaktabschnitt heisst «Kontakt» statt «Schreib mir». Der Text lautet: «Fragen zu einem Projekt, zum Studium oder zur Arbeit? Am einfachsten erreichst du mich per E-Mail.»

### Getestet

Chromium: Fragment springt zum Kontaktabschnitt, kein horizontaler Überlauf bei 320 und 1440 px.

## 2026-12-17 – ParkPrime-Prototyp füllt den Rahmen

### Korrigiert

Der Figma-Prototyp stand klein in einem hohen Rahmen mit viel Abstand. Der Rahmen hat jetzt die Proportionen des Prototyps (9:19, maximal 18 rem breit), und die Einbettung wird mit `--prototype-zoom: 1.28` leicht vergrössert und vom Rahmen beschnitten. Der Wert ist geschätzt aus dem Screenshot des Projektinhabers (Prototyp füllte rund 75 % der Rahmenhöhe), weil Figma in der Prüfumgebung nicht lädt.

### Offen

Die Darstellung ist im echten Browser zu kontrollieren. Der Zoomfaktor lässt sich in `css/styles.css` an einer Stelle ändern.

## 2026-12-17 – Skills: Präsentationen

### Geändert

Das Tag «Abschlusspräsentation» bei Projektmanagement und Zusammenarbeit heisst «Präsentationen».

## 2026-12-17 – Skills: Miro entfernt

### Geändert

Das Tag «Miro» bei Projektmanagement und Zusammenarbeit entfällt auf Wunsch des Projektinhabers. Der Eintrag «Skill-Tags: Diagramme, Methoden, Werkzeuge» weiter unten nennt Miro noch als damals ergänzt.

## 2026-12-17 – Zeitstrahl: gleichmässige Füllung ab dem ersten Scrollen

### Korrigiert

Die Füllung begann erst, wenn der Zeitstrahl schon zur Hälfte durchgescrollt war, und sprang dann in grossen Schritten. Ursache: Die Füllkante hing an der Fensterposition der Punkte und wurde mit `max` nach unten begrenzt. Jetzt ist die Füllung linear an die Scrollstrecke gekoppelt: Ab dem ersten Scrollschritt wächst sie, und der letzte Punkt ist erreicht, wenn er auf etwa 55 % der Fensterhöhe steht. Bei reduzierter Bewegung und ohne JavaScript unverändert vollständig gefüllt.

### Getestet

Skript mit Scrollschritten von 0 bis zum Seitenende bei 1440×900, 1920×1080, 390×844 und 1024×600: Der Fortschritt steigt gleichmässig, oben ist nur Schritt 1 erreicht, unten alles gefüllt.

## 2026-12-17 – Skills: Bemerkung ausgerichtet

### Korrigiert

Die Bemerkung neben «Skills» stand frei neben der Überschrift. Sie steht jetzt ab 48rem in der rechten Spalte der Skill-Liste, auf der Grundlinie der Überschrift, mobil darunter. Sichtprüfung bei 1440, 768 und 390 px.

## 2026-12-17 – Startseite: Links zu den Seiten und Kontakt

### Neu

- Startseite: Abschnitt «Mehr über mich» mit Links zu Mein Weg, Projekte und Hobbys, jeweils mit einem Satz, der nur Belegtes nennt.
- Startseite: Abschnitt «Schreib mir» mit E-Mail-Link (`mailto:`) und sichtbarer Adresse. Die Adresse hat der Projektinhaber für die Veröffentlichung angegeben. Kein LinkedIn-Link, weil es kein Profil gibt.
- Skills: Bemerkung «Werkzeuge und Themen aus Beruf, Studium und eigenen Projekten.» neben der Überschrift.

### Getestet

Chromium, 320, 390 und 1440 px: kein horizontaler Überlauf auf Start und Mein Weg, ein `h1`, Sichtprüfung der Startseite bei 1440 px. Der `mailto:`-Link wurde nicht in einem Mailprogramm geöffnet.

## 2026-12-17 – Skill-Tags: Diagramme, Methoden, Werkzeuge

### Geändert

Nach Angabe des Projektinhabers ergänzt: «UML-Diagramme» (Oberbegriff statt einzelner Diagrammarten) bei Requirements Engineering, «Agile Methoden (Scrum, Kanban)» und «Miro» bei Projektmanagement und Zusammenarbeit. Jira nutzt er nicht und steht nicht dort.

## 2026-12-17 – Skill-Tags erweitert

### Geändert

Die Tags bei den Skills sind ergänzt. Requirements Engineering: Projektauftrag, Systemziele, MVP-Scope und UML (UML nach Angabe des Projektinhabers). Projektmanagement und Zusammenarbeit: Business Model, Pitching, Abschlusspräsentation. Softwareentwicklung und Design: TypeScript, Vue 3, Vite, Node.js, Strapi, REST-API, SQLite, PostgreSQL, Jupyter Notebook, Java, Fabric, C#, GitHub Actions. IT-Infrastruktur: LXC-Container, Docker Compose, Home Assistant. Alle Tags ausser UML stehen schon bei den Projekten auf `projekte.html` und sind dort belegt.

### Offen

Weitere Werkzeuge und Methoden, die der Projektinhaber genutzt hat (z. B. weitere Diagrammarten), sind noch zu nennen.

## 2026-12-17 – Zeitstrahl-Linie am Seitenanfang, ParkPrime-Beitrag

### Korrigiert

Beim Öffnen von «Mein Weg» war die goldene Linie schon fast bis zum vierten Punkt gefüllt, während die Punkte noch grau waren. Ursache: Die Füllkante stand fest bei 55 % der Fensterhöhe, auf grossen Fenstern lag deshalb ein Grossteil des Zeitstrahls schon «dahinter». Jetzt ist ganz oben nur der erste Punkt erreicht und die Linie noch leer. Mit dem Scrollen wandert die Füllkante bis auf etwa die Mitte des Fensters. Geprüft mit Skript bei 1440×900, 1920×1080, 390×844 und 1024×600: oben nur Schritt 1 erreicht, am Ende alles gefüllt.

### Geändert

ParkPrime, Mein Beitrag: «Der gesamte technische Teil einschliesslich des Python-Notebooks, in alleiniger Verantwortung».

## 2026-12-17 – Projektdetails vereinheitlicht

### Geändert

Die Projektdetails sind nach den neuen Angaben geprüft. Die drei Studienprojekte folgen jetzt derselben Reihenfolge (Kontext, Ausgangslage, Ergebnis im Team, Mein Beitrag, Stand). Bei SkillSwap heisst «Umfang im Team» jetzt «Ergebnis im Team», steht vor «Mein Beitrag», und ein Stand («Umgesetzte Plattform.») ist ergänzt. Bei Portal Islands heisst «Umsetzung» jetzt «Umfang», wie bei Escape the Tide. Alle übrigen Angaben blieben nach der Prüfung unverändert, weil sie zu den Angaben des Projektinhabers passen.

### Getestet

Chromium, Sichtprüfung der Projektdetails, kein horizontaler Überlauf.

## 2026-12-17 – Projekttexte geprüft und überarbeitet

### Geändert

- PlantBuddy: Der doppelte Hinweis «nicht umgesetzt» steht nur noch im Stand («Konzept, nicht umgesetzt.»).
- SkillSwap: Modul WSEG ergänzt, «Gruppenarbeit» heisst «Teamarbeit», die Zeile «Ziel» entfällt, weil sie den Einstiegstext wiederholte.
- ParkPrime: Der Prototyp vergleicht Parkmöglichkeiten am Ziel nach Zeit und Kosten (statt der unklaren «Berechnung ab frei wählbarem Startpunkt»). Das Python-Notebook (Jupyter) als Proof of Concept ist ergänzt, auch als Technologie und im Ergebnis. «Navigation starten» führt laut Stand zu Google Maps.
- Homelab: Die Trennung der Gameserver steht nur noch im Aufbau.
- Portal Islands: «Aufstieg zu Netherite-Ausrüstung» heisst «Fortschritt mit neuer, stärkerer Ausrüstung» (der Begriff war ohne Minecraft-Kenntnis unverständlich und nicht belegt).
- Dashboard: Der Satz «Die Bilddarstellung zeigt Beispieldaten» entfällt. Er stammte aus der Zeit, als das Dashboard noch als Konzept galt.
- Escape the Tide: «übersetzt» statt «übertragen», Beitrag leicht geglättet.

### Getestet

Chromium, Sichtprüfung der Projektseite, kein horizontaler Überlauf. Die Texte stammen aus den Angaben des Projektinhabers vom 17.12.2026.

## 2026-12-17 – Korrekturen Mein Weg, Hobbys und Projekte

### Korrigiert

- Zeitstrahl: Die goldene Linie beginnt jetzt genau am ersten Punkt und endet am letzten. Vorher lief eine durchgehende Linie mit festem Abstand oben und unten, die Füllung begann deshalb zwischen den Punkten. Jetzt zeichnet jeder Schritt das Linienstück bis zum nächsten Punkt (`--fill` je Schritt statt einer Variable für die ganze Liste).
- Hobbys: Die Nummern ab 02 brachen um und wirkten uneinheitlich, weil die Serifenschrift Mediävalziffern verwendet. Nummern stehen jetzt in der Fliesstextschrift mit gleich breiten Ziffern, ohne Umbruch. Dasselbe gilt für die Nummern im Zeitstrahl.
- ParkPrime: Der Prototyp wird mit `scaling=contain` eingebettet und der Rahmen um den Prototyp ist auf einen schlichten Rand im Seitenton reduziert (Seitenverhältnis 5:7). Die Bildunterschrift ist kürzer und gleichmässig umgebrochen.

### Geändert

- Rekrutenschule heisst «Rekrutenschule als Truppenbuchhalter». «Organisation von Softwarepräsentationen» heisst überall «Organisation von Events» (Zeitstrahl, Skill-Text, Tag).
- Showroom-Link ohne Zusatz «(neuer Tab)», der Link öffnet weiterhin in einem neuen Tab.
- Bei Homelab und Dashboard heisst das Feld «Weiterentwicklung» jetzt «Geplant», die Sätze beginnen mit «Geplant ist» beziehungsweise «Geplant sind».

### Getestet

Chromium, 390 und 1440 px: kein horizontaler Überlauf, Sichtprüfung der Linie, der Hobbys und der Projektseite. Der Figma-Prototyp lässt sich in der Prüfumgebung nicht laden (Hosts gesperrt), Rahmen und Skalierung sind deshalb im echten Browser zu kontrollieren.

## Überarbeitung Ü28 – Mein Weg und Hobbys als eigene Seiten

### Neu

- `mein-weg.html`: Zeitstrahl mit Nummer und Art des Schritts links, goldene Linie mit Punkten. Die Linie füllt sich beim Scrollen (kleines Skript in `js/main.js`, Steuerung über die CSS-Variable `--progress`). Ohne JavaScript oder bei reduzierter Bewegung ist sie vollständig gefüllt, die Textfarben ändern sich nie. Darunter «Was ich daraus mache» mit Button zu den Projekten und das bisherige Profilbild.
- `hobbys.html`: Einleitung, Kapitelübersicht und je Hobby ein Kapitel mit Nummer, Titel, Text und Bild (Wandern, Reisen, Leichtathletik) sowie ein viertes Kapitel «Technik» ohne Bild. Weitere Hobbys brauchen nur einen kopierten Block und einen Eintrag in der Übersicht.

### Geändert

Navigation in allen Seiten: Start, Mein Weg, Projekte, Hobbys. Der zweite Startseiten-Button heisst «Mein Weg». Die Zeitstrahltexte und die fünf Skill-Karten sind unverändert aus der bisherigen Seite übernommen (Entscheid des Projektinhabers). `ueber-mich.html` leitet nur noch weiter (Meta-Refresh, `noindex`); `js/main.js` setzt alte Fragmente um (`#hobbys` → `hobbys.html`, `#skills` und `#mein-weg` → `mein-weg.html`). Alte CSS-Regeln für Hobbybilder und den Zeitstrahl wurden ersetzt.

### Warum

Wunsch des Projektinhabers: Mein Weg vor Projekte, Hobbys als eigener Bereich mit mehr Platz, Zeitstrahl mit sichtbarem Fortschritt.

### Getestet

Chromium (Playwright, lokaler Server), 320, 768, 1024 und 1440 px: kein horizontaler Überlauf, ein `h1` pro Seite, keine Konsolenfehler ausser gesperrten Figma-Hosts der Prüfumgebung, alle internen Links und Fragmente gültig, Umleitungen von `ueber-mich.html` und `index.html` korrekt. Fortschrittslinie bei Scrollposition oben, Mitte und unten geprüft, bei reduzierter Bewegung und ohne JavaScript vollständig gefüllt. Screenshots bei 320 und 1440 px angesehen. Nicht geprüft: Firefox, WebKit, 200 % Schrift, Screenreader, Touch-Hardware.

### Offen

Texte zu Wandern, Reisen und Technik bestehen nur aus den bereits vorhandenen Sätzen. Jahre im Zeitstrahl fehlen.

## Überarbeitung Ü27 – Projekttexte überarbeitet

### Geändert

Die Texte aller sieben Projekte auf `projekte.html` sind überarbeitet: Jeder Einstiegstext sagt zuerst, worum es geht (z. B. «Portal Islands ist eine Minecraft-Mod …», «Escape the Tide ist ein Taktikrätsel …»), Gruppenergebnisse sind als «Ergebnis im Team» gekennzeichnet, Zuschreibungen wie «Das Tablet illustriert …» und die Du-Ansprache bei Escape the Tide sind entfallen. ParkPrime nennt jetzt den Leitgedanken «Praktisch parkieren», das Ergebnis (Prototyp und Produktbericht mit technischem Konzept) und dass «Navigation starten» im Prototyp ein Platzhalter ist. Homelab nennt Proxmox bereits im Einstieg, Dashboard ist klar als Konzept mit Beispieldaten beschrieben.

### Ergänzt (Angaben des Projektinhabers vom 17.12.2026)

PlantBuddy: 3. Semester, Team mit fünf Personen, Beitrag in Requirements Engineering, Business Model und Pitching. SkillSwap: 4. Semester, Team mit fünf Personen, Beitrag Frontend und Backend, als umgesetzte Plattform beschrieben. ParkPrime: 5. Semester, Team mit sechs Personen, gesamter technischer Teil in alleiniger Verantwortung, neuer Link zum Showroom neben dem Figma-Link. Das private SkillSwap-Repository ist nicht verlinkt.

Homelab, Portal Islands, Dashboard und Escape the Tide (Angaben vom 17.12.2026): Das Dashboard gilt jetzt als lauffähig und im privaten Netzwerk genutzt (vorher «Konzept»), Escape the Tide als spielbare Entwicklungsversion mit 50 Level in zehn Kapiteln. Technologiezeilen wurden für alle vier ergänzt. Portal Islands ist als «in Entwicklung, nicht veröffentlicht» beschrieben, ohne Versionsnummern und Termine. Beim Homelab stehen nur allgemeine Angaben, ohne Sicherheitsdienste und Netzdetails. Als Beitrag steht bei Escape the Tide, dass ich Regeln und Funktionsumfang definiert und die KI-gestützte Umsetzung gesteuert habe. Unklare Angaben aus den Projektzusammenfassungen sind nicht übernommen. Die Formulierung zum Beitrag («definiert, KI-gestützt umgesetzt») gilt nach Angabe des Projektinhabers allgemein für die Entwicklungsprojekte und steht deshalb auch bei Portal Islands und Dashboard, nicht bei den Teamprojekten und nicht beim Homelab.

ParkPrime: Der klickbare Figma-Prototyp ist direkt auf der Projektseite eingebettet (iframe im Handy-Rahmen, `loading="lazy"`, feste Proportionen 9:19, `title`-Attribut, maximal 20 rem breit, damit mobil nichts überläuft). Die Bildunterschrift bleibt als Rückfall mit Link zu Figma stehen, auch wenn der Embed nicht lädt. Der Link in den Projektdetails entfällt, der Showroom-Link bleibt.

### Korrigiert

`README.md` erwähnte noch die in Ü26 entfernte Sprungzeile auf der Projektseite.

### Warum

Die Texte waren zu allgemein. Ergänzt wurden nur Angaben, die der Projektinhaber geliefert hat oder die schon auf der Seite standen. Rollen, Jahre, Teamgrössen, Ergebnisse und Stände ohne Beleg wurden nicht ergänzt.

### Getestet

Chromium (Playwright, lokaler HTTP-Server), 320, 768, 1024 und 1440 px: kein horizontaler Überlauf, ein `h1`, sieben Projekte, keine Konsolenfehler. Figma-Embed: Die Adresse wird von Figma angenommen und der Rahmen lädt die Datei «Parkprime». Der Prototyp selbst blieb in der Prüfumgebung weiss, weil dort weitere Figma-Hosts gesperrt sind. Die Anzeige und das Durchklicken des Prototyps sind deshalb nicht geprüft. Die Embed-Adresse hat keine Startansicht (`node-id`) und muss im Browser kontrolliert werden.

### Offen

Technologien von PlantBuddy fehlen. Wie viel KI-Unterstützung bei Portal Islands genannt wird, ist mit dem Projektinhaber zu klären. Der Showroom-Link ist nicht auf Erreichbarkeit geprüft.

## Überarbeitung Ü26 – Sprungzeile auf der Projektseite entfernt

### Entfernt

Die Zeile mit Sprunglinks oben auf `projekte.html` entfällt. Zwei Gestaltungsversuche (nummerierte Liste, abgesetzte Fläche) wirkten wie eine Wiederholung der Projekte darunter. Die Seite beginnt jetzt mit Titel, Einleitung und dem ersten Projekt, getrennt durch Abstand und eine goldene Linie.

### Geändert

Ab 64rem wechselt die Bildseite von Projekt zu Projekt (Projekt 1 Bild rechts, Projekt 2 links usw.), damit die lange Liste Rhythmus bekommt. Nur die Darstellung wechselt, die Reihenfolge im HTML (Text, dann Bild) bleibt für Screenreader und ohne JavaScript gleich. Mobil und im Tablet bleibt die Anordnung einspaltig.

### Warum

Rückmeldung des Projektinhabers: Die Übersicht wirkte zufällig und zu ähnlich wie die Projekte. Die Navigation im Kopf führt zur Seite, die Projekte folgen direkt. Die Anker (`projekte.html#plantbuddy` usw.) bleiben für Direktlinks, Skills und Zeitstrahl erhalten.

### Getestet

Chromium, 320 bis 1440 px: Prüfungen angepasst (Direktaufruf der sieben Anker, Überschrift unter der Kopfzeile, Details, 3:2, Links, Umleitungen), 0 Fehler. Die Seite «Über mich» behält ihre Sprungzeile.

## Überarbeitung Ü25 – Projektseite wärmer gestaltet, Technologien ergänzt

### Neu

Kurze Einleitung in Ich-Form unter dem Titel. Pro Projekt eine goldene Nummer und die Art («Studium, im Team» oder «Eigenes Projekt») über dem Titel. Unter dem Text steht eine dezente Werkzeugzeile im Stil der Skills, wo die Technologien bekannt sind: SkillSwap (Vue 3, TypeScript, Node.js, Strapi, SQLite, REST-API), ParkPrime (Figma), Homelab (Proxmox, Virtualisierung, Netzwerksegmentierung, Datensicherung) und Portal Islands (Java, Fabric). Bei PlantBuddy, Dashboard und Escape the Tide fehlen belegte Angaben, dort steht keine Zeile.

### Geändert

Trennlinien zwischen den Projekten in gedämpftem Gold, «Projektdetails» als warme Fläche mit Rahmen und ruhigem Hover, Bilder mit abgerundeten Ecken. Die Zeilen «Technologien» (SkillSwap) und «Werkzeug» (ParkPrime) aus den Details sind in die Werkzeugzeile gewandert. Keine neuen Farben, Schatten oder Verläufe.

### Warum

Rückmeldung des Projektinhabers: Projektseite wirkte karg und kalt, Technologien sollen wo möglich sichtbar sein.

### Getestet

Chromium, 320 bis 1440 px: dieselben 440 Prüfungen wie bei Ü24, 0 Fehler. Screenshots bei 390 und 1440 px angesehen.

### Offen

Java und Fabric (Portal Islands) stammen aus dem Gesamtauftrag und sind vom Projektinhaber noch zu bestätigen. Für PlantBuddy, Dashboard und Escape the Tide fehlen Technologieangaben.

## Überarbeitung Ü24 – Gesamtprüfung und Dokumentation des Umbaus

### Geändert

`README.md` beschreibt jetzt drei Seiten, die neue Dateistruktur und die Umleitung alter Adressen. Der Abschnitt zum Rundgang ist entfernt.

### Getestet

Chromium (Playwright 1.63.0, headless, lokaler HTTP-Server), Breiten 320, 768, 1024 und 1440 px: 440 Prüfungen, 0 Fehler, keine Konsolenfehler und keine Fehlerantworten. Geprüft wurden pro Seite und Breite: kein horizontaler Überlauf, genau ein `h1`, genau ein `aria-current="page"`, textgleicher Header und Footer auf allen drei Seiten, alle internen Links samt Fragmenten, 7 Projekte × Direktaufruf und Klick in der Sprungzeile (Überschrift landet unter der Kopfzeile), Projektdetails öffnen ohne Versatz des Bildes, alle Projektbilder im Verhältnis 3:2, sieben Umleitungen alter Fragment-Adressen. Screenshots bei 390 und 1440 px angesehen.

### Offen

Firefox, WebKit und echtes Safari, Screenreader (Schritt 4.2) und echte Touch-Hardware sind nicht geprüft. Die Prüfskripte liegen nicht im Repository.

## Überarbeitung Ü23 – Startseite für ein Foto vorbereitet

### Geändert

Die Startseite ist eine eigene, schlanke Seite. Die zwei Einstiege führen zu «Projekte» und «Über mich». Das Foto des Projektinhabers ersetzt das Hero-Bild, sobald es geliefert ist. Bis dahin bleibt die bisherige Grafik `assets/seiten/start.webp` stehen, es gibt kein Platzhalterbild.

### Offen

Foto (Hochformat, mindestens 1200 × 1500 px) und die Frage, ob die bisherige Grafik danach auf «Über mich» verwendet wird oder entfällt.

## Überarbeitung Ü22 – Projektseite mit allen Projekten

### Neu

`projekte.html` zeigt alle sieben Projekte gross untereinander: Text links, Bild rechts (3:2), darunter «Projektdetails» in zwei Spalten, mobil untereinander. Eine Sprungzeile mit sieben Textlinks steht oben (ohne JavaScript). Das erste Bild lädt sofort, die übrigen lazy.

### Entfernt

Projektauswahl mit Miniaturen, Rundgang mit Fortschrittsbalken und Start/Pause, Verlaufseingriffe, «Zum ausgewählten Projekt», Subgrid- und `inert`-Logik sowie die Scroll-Markierung der Navigation. Rund 120 Zeilen JavaScript und etwa 90 Zeilen CSS entfallen.

### Warum

Auf Wunsch des Projektinhabers sollen Projekte ohne Anklicken direkt gross sichtbar sein. Details bleiben per Klick erreichbar.

## Überarbeitung Ü21 – Seitenstruktur und Navigation

### Neu

Drei Seiten: `index.html` (Start), `projekte.html` und `ueber-mich.html` (Mein Weg, Skills, Hobbys mit Sprungzeile). Navigation «Start / Projekte / Über mich» mit `aria-current="page"`, identischer Header und Footer in jeder Seite, pro Seite eigener Titel, eigene Beschreibung, eigene kanonische Adresse und ein `h1`. Skills und Zeitstrahl verlinken auf `projekte.html#…`.

### Geändert

`js/main.js` enthält nur noch die Jahresanzeige und die Umleitung alter Adressen (`index.html#plantbuddy`, `#projekte`, `#skills`, `#mein-weg`, `#ueber-mich`, `#hobbys`) auf die neue Seite mit gleichem Fragment. Ohne JavaScript ist diese Umleitung nicht möglich.

### Warum

Auftrag des Projektinhabers (Variante A, dritte Seite «Über mich»). Ersetzt den bisherigen Entscheid «Onepager» und die Rundgangs-Anforderungen der Projektanweisungen.

## 2026-12-16 – Neues ParkPrime-Motiv

### Geändert

`assets/projekte/parkprime.webp` zeigt jetzt das Modell eines mehrstöckigen Parkhauses mit Wendelrampe, Einfahrt mit Schranke und warm beleuchteten Ebenen statt des Stadtdioramas. Es folgt der Bildsprache der übrigen Motive: ein einzelnes fotorealistisches Objekt, dunkler Studiohintergrund, warmes Licht, Reflex auf dunklem Boden, keine Schrift ausser dem P-Symbol. Das Original (1536 × 1024 px, 3:2) hatte oben nur rund 4 % Rand. Es wurde auf 88 % verkleinert, auf einer `#100e0c`-Fläche platziert, am Rand weich ausgeblendet und im Hintergrund auf `#100e0c` angehoben (Ränder danach 16/14/12). Ergebnis 870 × 580 px (3:2), 30 KB. Der Alternativtext beschreibt das Parkhausmodell.

### Warum

Das Stadtdiorama wirkte flach und hell und wich von den übrigen Motiven ab (Rückmeldung des Projektinhabers).

### Getestet

Chromium (Playwright 1.63.0, headless): Wiederholung der Prüfungen aus Ü15 (223) und der Gesamtprüfung (77) mit dem neuen Bild, siehe unten. Miniatur bei 250 px angesehen.

## 2026-12-16 – Skills: Python und SQL

### Geändert

Im Bereich «Softwareentwicklung und Design» stehen zusätzlich Python und SQL in der Werkzeugliste, auf Wunsch des Projektinhabers.

### Getestet

Chromium: Die Werkzeugliste bricht bei 320 px sauber um, kein horizontaler Überlauf (Ü17-Prüfung wiederholt, bestanden).

## 2026-12-16 – Rundgang: acht Sekunden, ohne sichtbare Beschriftung

### Geändert

Auf Wunsch des Projektinhabers (ersetzt die frühere Vorgabe von zehn Sekunden):

- Der Rundgang zeigt jedes Projekt **acht** statt zehn Sekunden lang (`interval = 8000` in `js/main.js`). Alle übrigen Regeln bleiben: Hover und blosser Fokus pausieren nicht, eine Auswahl oder das Öffnen der Projektdetails pausiert dauerhaft, «Start» beginnt ein volles Intervall, Ruhen bei verborgenem Tab und ausserhalb des Sichtfelds, pausierter Start bei reduzierter Bewegung und Direktlink.
- Die sichtbare Beschriftung «Projektrundgang» entfällt. Für Screenreader trägt die Steuerung weiterhin `role="group"` mit `aria-label="Projektrundgang"`.
- README angepasst («acht Sekunden»). Frühere Changelog-Einträge nennen weiter zehn Sekunden, weil sie den damaligen Stand beschreiben.

### Getestet

Chromium (Playwright 1.63.0, headless) in Echtzeit mit angepassten Zeiten: PlantBuddy wechselt nach acht Sekunden zu SkillSwap, Hover und Fokus pausieren nicht, Auswahl pausiert dauerhaft, nach «Start» ist nach 7,5 Sekunden noch dasselbe Projekt und nach 8,5 Sekunden das nächste sichtbar, verborgener Tab ruht (simuliert), reduzierte Bewegung und Direktlink starten pausiert. Wiederholung der Ü15-Prüfungen (223) und der Gesamtprüfung (77), alle bestanden, keine Konsolenfehler. Firefox, WebKit, Screenreader und Touch-Hardware nicht geprüft.

## 2026-12-16 – Korrektur der Projektansicht

### Korrigiert

Auf der Live-Seite wirkte die Ansicht nach dem Anklicken eines Projekts auseinandergezogen: Text, Grossbild (rund 470 px hoch bei 1440 px) und aufgeklappte Projektdetails standen untereinander, die Details lagen unter dem sichtbaren Bereich, und links neben ihnen blieb unter der Projektliste eine grosse leere Fläche. Ursache war der einspaltige Aufbau der Detailspalte (Text, Bild, Details), den Ü15 aus der Ü12-Struktur übernommen hat.

Ab 64rem stehen jetzt Text und Bild nebeneinander (Spalten 5 : 6, das Bild bleibt oben rechts in der gemeinsamen ersten Zeile), die Projektdetails darunter in zwei Spalten. Die Titelgrösse ist etwas kleiner (bis 2,75rem). Die Projektliste bleibt ab 48rem bei Fensterhöhen ab 46rem beim Scrollen sichtbar (`position: sticky`). Unter 64rem bleibt die bisherige Reihenfolge Text, Bild, Details, die Details ebenfalls zweispaltig ab 48rem. Der Linktext zum Figma-Prototyp heisst «Figma-Prototyp öffnen (neuer Tab)».

Geprüfte Alternativen: (A) nur Details kompakter, Bild gross darüber: Details bleiben unter dem sichtbaren Bereich; (B) Details als Zweispalter unter dem grossen Bild: gleiche Schwäche; (C) Text und Bild nebeneinander mit Details darunter: gewählt, die gesamte Ansicht passt bei 1440 × 900 px in ein Fenster (Detailbereich 672 statt 1058 px hoch).

### Getestet

Chromium (Playwright 1.63.0, headless): erneut alle 223 Prüfungen aus Ü15 bei 320, 768, 1024 und 1440 px bestanden (Auswahl, Hash, Fokus, 3:2, Bildoberkante und Archivüberschrift stabil, Öffnen der Details verschiebt das Bild nicht und pausiert den Rundgang, 200 % Schrift, kein Überlauf). Sichtprüfung bei 1440 und 1100 px. Firefox, WebKit, Screenreader und Touch-Hardware nicht geprüft.

## 2026-12-16 – Grafiken SkillSwap und ParkPrime

### Neu

`assets/projekte/skillswap.webp` ersetzt den Platzhalter: zwei goldene Profilkarten mit Symbolen für verschiedene Fähigkeiten (Schraubenschlüssel, Pinsel, Code, Plektrum), verbunden durch einen leuchtenden Bogen, auf dunklem Boden mit Reflexen. 870 × 580 px (3:2), 22 KB. Das Original (1536 × 1024 px, 3:2) hatte rundum ca. 11 % Rand, die Reflexion reichte aber bis an die untere Bildkante. Die untere Bildhälfte wurde deshalb weich auf den Hintergrund ausgeblendet und der Hintergrund auf exakt `#100e0c` angehoben (Eckwerte danach 16/14/12). Der Alternativtext beschreibt Karten, Symbole und Bogen.

### Geändert

In den Projektdetails von ParkPrime steht der Link auf die Figma-Datei des Prototyps (`target="_blank"`, `rel="noopener noreferrer"`, Linktext nennt den neuen Tab). Der Projektinhaber hat bestätigt, dass die Datei öffentlich ist. Die Adresse wurde aus der Datei-ID abgeleitet. Ob sie ohne Anmeldung erreichbar ist, konnte die Prüfumgebung nicht testen (Zugriff auf figma.com gesperrt).

Die ParkPrime-Grafik bleibt die Fassung «Studio dunkel». Die zusätzlich gelieferte Fassung «Produktfoto» hat stärkere Schärfentiefe und Vignette, das Motiv füllt aber nur etwa die halbe Bildhöhe und die rechte Seite ist unscharf. In der Miniatur bei 300 px Breite sind Parkhaus, Route und Parkfeld in «Studio dunkel» deutlich besser lesbar.

### Getestet

Chromium (Playwright 1.63.0, headless): erneut die Prüfungen aus Ü15 (223) und Ü20 (77) mit den neuen Bildern, alle bestanden, keine Konsolenfehler, keine Fehlerantworten, kein Layoutversatz bei verzögertem Bildladen. Miniaturen aller sieben Motive bei 250 bis 300 px angesehen.

### Offen

Link zum ParkPrime-Beitrag im Showroom: Der Projektinhaber liefert die URL später. Bis dahin steht auf der Seite weder ein Platzhalter noch ein toter Link. Firefox, WebKit, Screenreader und Touch-Hardware wie bisher. Die übrigen offenen Fakten stehen in den Einträgen Ü13 bis Ü20.

## Überarbeitung Ü20 – Gesamtprüfung und Dokumentation

### Neu

`assets/seiten/favicon.svg` (goldenes «A» auf dem Seitenhintergrund) verhindert fehlende Favicon-Anfragen. Im Kopfbereich ergänzt: `theme-color`, `canonical` und die Open-Graph-Angaben `og:type`, `og:locale`, `og:title`, `og:description` und `og:url`. Ein `og:image` fehlt bewusst, weil kein geeignetes Vorschaubild (z. B. 1200 × 630 px) vorliegt.

### Geändert

README: sieben Projekte, Projektdetails, «Projektrundgang», Navigation «Mein Weg», Favicon, Fortschritt und Prüfstand. Dieser Changelog enthält Ü13 bis Ü19 vollständig.

### Getestet

Gesamtprüfung in drei Durchgängen. Lokal mit Chromium (Playwright 1.63.0, headless) und gesteuerten Eingaben, 77 Prüfungen, alle bestanden:

- **Inhalt und Benutzerführung:** Alle sieben Projekte, Zeitstrahl, Skills mit zehn Projektlinks und Navigation durchgesehen. Alle Sprungziele existieren. Rechtschreibung nach Schweizer Regeln (kein ß) gelesen, nicht durch ein Werkzeug geprüft.
- **Gestaltung und Bedienung:** Alle sieben Projektauswahlen bei 320, 768, 1024 und 1440 px (je 28 Auswahlen, jeweils nach frischem Laden, also mit Erstklick): richtiges Projekt, Hash, Fokus auf dem Listenlink, kein horizontaler Überlauf, 3:2-Bildfläche, stabile Scrollposition und Archivüberschrift. Verlauf zurück und vorwärts. Verzögertes Laden der Projektbilder ohne Layoutverschiebung. Frühere Prüfungen zu Details, 200 % Schrift und Projektlinks stehen in Ü15 bis Ü19.
- **Rundgang in Echtzeit:** Hover und blosser Fokus pausieren nicht, eine Auswahl pausiert dauerhaft, «Start» beginnt ein volles Intervall (nach 9,5 s noch gleich, nach 10,5 s Wechsel). Bei verborgenem Tab (simuliert über `document.hidden`) ruht der Timer. Bei reduzierter Bewegung startet der Rundgang pausiert. Direktlink startet pausiert.
- **Technik:** Keine doppelten IDs, ein `h1`, keine Sprünge in der Überschriftenebene, Bilder mit Breite und Höhe, Alt-Texte der Grossbilder, `lang="de-CH"`, keine Fehlerantworten und keine Konsolenfehler. Gesamtgrösse der geladenen Ressourcen rund 724 KB. Funktion ohne JavaScript für alle sieben Projekte.

Nicht geprüft: Firefox und WebKit (in der Prüfumgebung nur Chromium vorhanden, also 56 der 84 Kombinationen aus Projektauswahl, Browser und Breite noch nicht), echtes Safari, Screenreader (Schritt 4.2) und Touch-Hardware. Die Abnahmeläufe wurden nicht ins Repository aufgenommen.

### Korrigiert

Während der Pakete aufgefallen und behoben: Umbruch der Rundgangsteuerung bei 320 px mit 200 % Schrift (Ü15) und der Rücksprung im Footer bei 320 px (Ü19).

### Offen

- SkillSwap-Grafik ersetzen (Platzhalter).
- Bestätigungen: Jahre, Abschlüsse und Studienbezeichnung, persönliche Beiträge und Rollen je Projekt, Teamgrössen, Projektstände, Skills-Werkzeuge, Links (Figma, Berichte). Ein LinkedIn-Profil gibt es laut Projektinhaber nicht, daher keine Verlinkung und kein Kontaktabschnitt.
- Prüfung in Firefox und WebKit, Schritt 4.2 und Touch-Hardware.
- Optional: `og:image` und Tests im Repository.

## Überarbeitung Ü19 – Hobbys und Footer

### Geändert

- Hobbys: Zu Wandern, Reisen und Leichtathletik steht je ein kurzer Satz in der Bildunterschrift. Die Beschriftung «Sprint» heisst «Leichtathletik» und nennt den Sprint, das Nachwuchsengagement bei der LV Thun stand bereits vorher dort. Die Fotogalerie und die Platzreservierung über die intrinsischen WebP-Masse bleiben unverändert.
- Footer: Name, Jahr (weiterhin per JavaScript aktualisiert) und «Zurück zum Seitenanfang» (`href="#"`, funktioniert ohne JavaScript).

### Warum

Der Rücksprung zielt bewusst auf `#` und nicht auf `#start`. Bei 320 px bleibt der Startabschnitt unter der zweizeiligen, mitscrollenden Kopfzeile stehen, `#start` endete dort bei 115 px Scrollposition. `#` scrollt ganz nach oben. Die Sätze zu Wandern und Reisen sind bewusst neutral gehalten. Es werden keine Erlebnisse oder Angaben erfunden. LinkedIn ist nicht eingebaut, weil es laut Projektinhaber kein Profil gibt. Es gibt weder einen Kontaktabschnitt noch GitHub-Verlinkungen.

### Getestet

Chromium (Playwright 1.63.0, headless) bei 320, 768, 1024 und 1440 px, 16 Prüfungen, alle bestanden: Bei zurückgehaltenen Hobbybildern und anschliessender Freigabe verschoben sich Beschriftungen und Footer um 0 px. Kein horizontaler Überlauf, auch bei 200 % Schrift. Rücksprung landet bei Scrollposition 0 und die Navigation markiert «Start». Keine Konsolenfehler. Sichtprüfung bei 1440 px. Firefox, WebKit, Screenreader und Touch-Hardware nicht geprüft.

### Offen

Persönliche Sätze zu Wandern, Reisen und Leichtathletik, sobald sie vorliegen.

## Überarbeitung Ü18 – Startseite und Navigation

### Geändert

Die Startseite zeigt den Text aus dem Entwurf: Untertitel «Digital Business & AI an der Berner Fachhochschule» und zwei Sätze zu kaufmännischer Praxiserfahrung, Interesse an Technologie und der Tätigkeit bei der Informaticon AG. Zwei Einstiege: «Projekte entdecken» (gefüllt) und «Mein Weg» (Umriss). Startbild und Fensterhöhe des Heros bleiben. Die Meta-Beschreibung lautet jetzt «Portfolio von Alessandro: Projekte, Skills und persönlicher Werdegang.» Die Navigation (Start, Projekte, Skills, Mein Weg, Hobbys) wurde bereits in Ü16 umbenannt.

### Warum

Der Einstieg soll informativer sein, ohne die Inhalte des Zeitstrahls zu wiederholen. Der Starttext nennt Ausbildung und Stationen nicht, das übernimmt «Mein Weg».

### Getestet

Chromium (Playwright 1.63.0, headless), Viewports 320 × 568, 320 × 900, 360 × 640, 768 × 900, 1024 × 700, 1440 × 900 und 1440 × 600, 63 Prüfungen, alle bestanden: kein horizontaler Überlauf, beide Buttons vollständig sichtbar und mindestens 30 px hoch, Hero höher als das Fenster bei 568 px Höhe, ohne Abschneiden (Seite scrollt). Alle fünf Navigationsziele per Klick: aktive Markierung stimmt, auch beim letzten Abschnitt am Seitenende. Hero-Button «Mein Weg» führt zum Zeitstrahl. Keine Konsolenfehler. Die Navigation bricht bei 320 px in zwei Zeilen um (Kopfzeile 131 px) und scrollt mobil mit. Firefox, WebKit, Screenreader und Touch-Hardware nicht geprüft.

## Überarbeitung Ü17 – Skills erweitern

### Neu

Fünf Kompetenzbereiche statt vier Einträgen: Business und Kundenbetreuung, Projektmanagement und Zusammenarbeit, Requirements Engineering, Softwareentwicklung und Design, IT-Infrastruktur. Jeder Bereich hat ein einheitliches Inline-SVG-Symbol (`aria-hidden`), einen kurzen Satz in Ich-Form, eine kompakte Werkzeugliste und, wo passend, Links auf die Projekte (zehn Links). Ab 48rem steht das Raster zweispaltig, mobil einspaltig. Es gibt keine Prozentwerte oder Bewertungen.

### Warum

Aufgenommen sind nur Angaben, die durch bestätigte Projekt- und Berufsangaben gedeckt sind. Nicht aufgenommen sind der Bereich «Data und Artificial Intelligence» sowie BPMN, UML, Scrum, Sprintplanung, Docker, Linux, Monitoring, n8n und Java. Sie stehen im Auftrag als Prüfgrundlage, sind aber noch nicht bestätigt. Die Verknüpfungen zu Projekten zeigen nur, wo ein Bereich im Portfolio vorkommt, und sagen nichts über den persönlichen Beitrag aus. Der letzte Bereich füllt bei ungerader Anzahl die ganze Zeile.

### Getestet

Chromium (Playwright 1.63.0, headless) bei 320, 768, 1024 und 1440 px: Für alle zehn Links wurde die Linkmitte per `elementFromPoint` getroffen und per Mausklick ausgelöst. Jeder Klick wählte das richtige Projekt. Jeder Link hat eine Trefferfläche über 10 px Höhe, `.skill a { display: inline-block; }` bleibt erhalten. Kein horizontaler Überlauf, auch bei 200 % Schrift. Keine Konsolenfehler. Sichtprüfung bei 1440 px. WebKit, Firefox, Screenreader und Touch-Hardware nicht geprüft. Die frühere WebKit-Fehlstelle (Link in Absatz im Rasterelement) kann deshalb nur in Chromium nachgestellt werden.

### Offen

Bestätigung der Werkzeuge je Bereich, des Bereichs «Data und Artificial Intelligence» und der Projektverknüpfungen. Persönliche Beschreibungstexte können ergänzt werden, sobald konkrete Angaben vorliegen.

## Überarbeitung Ü16 – Mein Weg

### Neu

Der Abschnitt «Über mich» ist ein Zeitstrahl «Mein Weg» (`#mein-weg`) mit sechs Stationen: Wirtschaftsmittelschule Thun inklusive Berufsmaturität, Berufseinstieg in die Kundenbetreuung für Business Software, Rekrutenschule, Studium Digital Business & AI an der BFH, Heute (Beruf und Studium parallel, als aktuelle Station mit `aria-current="step"` hervorgehoben) und Privat (technische Interessen mit Links auf Homelab, Portal Islands und Escape the Tide). Das bestehende Profilbild steht rechts und bleibt beim Scrollen am Zeitstrahl haften. Mobil läuft der Zeitstrahl einspaltig unter dem Titel. Die goldene Linie ist dünn und verläuft nach unten in eine schwächere Deckkraft.

### Geändert

Navigation: «Über mich» heisst «Mein Weg». Der alte Sprungziel-Name `#ueber-mich` bleibt als leerer Anker am Abschnittsanfang erhalten und führt ohne JavaScript an dieselbe Stelle.

### Warum

Stationen 4 und 5 hängen zeitlich zusammen. Deshalb steht «Beruf und Studium parallel» als aktuelle Station und nicht als zusätzlicher Schritt. Es gibt keine künstlichen Stationen. Der Zeitstrahl ist eine geordnete Liste (`ol`), Linie und Marker sind reines CSS. Die Station «Heute» wird nicht animiert. Scroll-Animationen entfallen, weil sie optional waren und zusätzliche Bewegung vermieden wird. Die Überschrift der Station nennt statt der Jahreszahl die Art der Station (Ausbildung, Berufseinstieg, Militär, Studium, Heute, Privat).

### Getestet

Chromium (Playwright 1.63.0, headless) bei 320, 768, 1024 und 1440 px, 24 Prüfungen, alle bestanden: Direktlink `#mein-weg` und alter Link `#ueber-mich` landen am Titel, die Navigation markiert «Mein Weg», kein horizontaler Überlauf, die Projektlinks im Zeitstrahl wählen das Projekt und haben eine Trefferfläche von mehr als 10 px Höhe, keine Konsolenfehler. Sichtprüfung bei 320 und 1440 px. Firefox, WebKit, Screenreader und Touch-Hardware nicht geprüft.

### Offen

Jahreszahlen, Abschlüsse, genaue Studienbezeichnung und Stationen müssen bestätigt werden. Die Texte nennen deshalb keine Jahre und formulieren neutral («besuchte», «stieg ein»). Die Layoutvarianten (wechselseitiger Zeitstrahl, kompakte Liste) wurden nicht umgesetzt, gewählt ist der einseitige Zeitstrahl.

## Überarbeitung Ü15 – Projektarchiv mit sieben Projekten

### Neu

- SkillSwap und ParkPrime als Listeneintrag und Artikel, in der Reihenfolge PlantBuddy, SkillSwap, ParkPrime, Homelab, Portal Islands, Dashboard, Escape the Tide. Der Rundgang läuft automatisch über alle sieben Einträge, das Intervall bleibt zehn Sekunden.
- Pro Projekt ein aufklappbarer Bereich «Projektdetails» (natives `details`-Element, ohne JavaScript bedienbar) mit Angaben, die bestätigt sind. Er liegt unterhalb des Grossbildes in einer eigenen Grid-Zeile, deshalb bleibt die Bildoberkante beim Öffnen an ihrer Position.
- Beschriftung «Projektrundgang» an der Rundgangsteuerung (`role="group"`). Bei schmaler Breite oder grosser Schrift bricht die Steuerung um.
- Alternativtexte für die sieben Grossbilder. Die Miniaturen bleiben `alt=""`, weil der Projektname daneben steht.
- `assets/projekte/skillswap.webp`: **Platzhalter**, kein endgültiges Motiv. Es ist eine schlichte Grafik aus zwei Profilkarten und goldener Verbindung und muss durch die Illustration aus Ü14 ersetzt werden.

### Geändert

- Variante A der Liste: etwas kleinere Abstände und Miniaturen (24 statt 28 % Breite). Gemessen bei 1024 und 1440 px: Variante A 595 und 556 px, Variante B (bisherige Grössen) 666 und 684 px Listenhöhe, bei Detailhöhen von 695 und 752 px. Beide passen, A lässt mehr Reserve.
- Öffnen der Projektdetails pausiert den Rundgang bis zum bewussten Start (`toggle`-Ereignis in der Capture-Phase). Beim Projektwechsel schliessen sich die Details. Direktlinks öffnen sie nicht.

### Warum

Sieben Einträge dürfen die Detailspalte nicht überragen. Details unterhalb des Bildes statt zwischen Text und Bild verhindern Bildsprünge. Texte enthalten nur bestätigte Angaben. Für SkillSwap stammen Technologien und Umfang aus der Gruppenbeschreibung im Auftrag und sind noch zu bestätigen. Persönliche Beiträge stehen nirgends.

### Getestet

Lokal mit Chromium (Playwright 1.63.0, headless) bei 320, 768, 1024 und 1440 px, 223 Einzelprüfungen, alle bestanden:

- Alle sieben Auswahlen: genau das richtige Projekt sichtbar, Hash, Fokus auf dem Listenlink, kein horizontaler Überlauf, 3:2-Bildfläche, Bildoberkante und Archivüberschrift in allen Projekten gleich.
- Öffnen der Projektdetails: Rundgang pausiert, Bildoberkante unverändert. Wechsel schliesst die Details.
- Bei 200 % Schrift: Bildoberkante in allen sieben Projekten gleich, kein Überlauf (nach Korrektur des Umbruchs der Rundgangsteuerung, die bei 320 px 26 px überlief).
- Echtzeit-Rundgang: PlantBuddy wechselt nach zehn Sekunden zu SkillSwap. Direktlink startet pausiert. Ohne JavaScript sind alle sieben Artikel erreichbar. Keine Konsolenfehler.
- Sichtprüfung bei 320 und 1440 px als Screenshot.
- Firefox, WebKit, Tastatur-Durchlauf mit allen Engines, Screenreader und Touch-Hardware nicht geprüft.

### Offen

Endgültige SkillSwap-Grafik. Persönliche Beiträge, Jahre, Teamgrössen und Entwicklungsstände für die Projektdetails.

## Überarbeitung Ü14 – Projektgrafik ParkPrime

### Neu

`assets/projekte/parkprime.webp`: Kartendiorama mit Parkhaus, P+R-Feld, Tramhaltestelle und goldener Route, 870 × 580 px (3:2), 21 KB. Das Motiv zeigt ein Konzept und keine laufende Anwendung. Es enthält keine Schrift ausser dem P-Symbol am Parkhaus.

### Warum

Die Analyse der fünf bestehenden Motive ergab: ein Objekt mittig und vollständig, dunkler Studiohintergrund `#100e0c`, warmes Seitenlicht, goldene Akzente, Bodenreflex, 3:2. Der freigegebene Entwurf erfüllt das. Das Original (2700 × 1800 px, 3:2, Rand ca. 10 bis 15 %) wurde auf 870 × 580 px verkleinert. Der Hintergrund wurde auf exakt `#100e0c` angehoben, damit zwischen Bild und Seite keine Kante entsteht.

### Getestet

Miniatur bei 250 px Breite angesehen: Parkhaus, Route, Parkfeld und Gleis bleiben erkennbar. Die Datei ist noch nicht in die Seite eingebunden (Ü15).

### Offen

Die Grafik für SkillSwap liegt nicht vor. Die Prompts für die externe Erstellung und die Analyse stehen ausserhalb des Repositorys. Bis zur Lieferung bleibt SkillSwap ohne endgültiges Motiv.

## Überarbeitung Ü13 – Projektinhalte vorbereiten

### Geändert

Der PlantBuddy-Text nennt zusätzlich Pflegeaufgaben und Erinnerungen und stellt klar, dass es keine umgesetzte App gibt. Beides stand bereits in den bestätigten Projektangaben. Die übrigen vier Texte (Homelab, Portal Islands, Dashboard, Escape the Tide) bleiben unverändert, weil weitere Angaben noch nicht bestätigt sind.

### Warum

Für sieben Projekte liegt eine Inhaltsvorlage ausserhalb des Repositorys vor, in der jede Angabe als bestätigt, Hinweis oder fehlend gekennzeichnet ist. Auf die Seite kommt nur Bestätigtes. SkillSwap und ParkPrime werden erst mit ihren Grafiken in Ü15 integriert, damit kein Artikel ohne Bild entsteht.

### Getestet

Lokaler Chromium-Test über HTTP bei 320, 768, 1024 und 1440 px: keine Konsolenfehler, kein horizontaler Überlauf, die Bildoberkante blieb bei allen fünf Projekten pro Breite gleich. Firefox, WebKit, Screenreader und Touch-Hardware nicht geprüft.

### Offen

Persönliche Beiträge, Jahre, Teamgrössen, Funktionsumfang und Entwicklungsstand der Projekte sowie Links.

## 2026-11-28 – Projektrundgang und Fortschritt in der README

### Korrigiert

Rundgangbeschreibung und Fortschrittsangabe an den Stand nach Ü12 angepasst. Screenreader-Prüfung und echte Touch-Hardware bleiben offen.

### Getestet

Lokaler Chromium-Test mit gesteuerter Browserzeit: Trotz Hover und Fokus wechselte PlantBuddy zu Homelab. Nach Enter auf Dashboard blieb die Auswahl über 20 Sekunden bestehen. Nach Start per Leertaste war bei 9,7 Sekunden Dashboard und bei 10,15 Sekunden Escape the Tide sichtbar.

## 2026-11-28 – Ladeverhalten der Hobbygalerie

### Korrigiert

Die drei Hobbybilder reservieren über ihre intrinsischen WebP-Masse bereits vor dem Laden Platz.

### Getestet

Lokales Chromium mit leerem Cache und zurückgehaltenen Bildantworten: Bei 320 px blieben die Bildhöhen von Wandern, Reisen und Sprint vor und nach dem Laden bei 168,02, 107,11 und 89,92 CSS-Pixeln. Alle drei Beschriftungen verschoben sich um 0 px. Bei 1440 px entsprachen Bildflächen und Ausschnitte dem vollständig geladenen Ausgangsstand.

## Überarbeitung Ü12 – Projektarchiv ohne Sprünge

### Neu

Im einspaltigen Layout führt «Zum ausgewählten Projekt» gezielt zum Titel.

### Geändert

Die Auswahl aktualisiert Detailansicht und Projekthash und lässt den Fokus auf dem Listenlink. Zurück und Vorwärts stellen die Auswahl wieder her. Ohne JavaScript bleiben alle fünf Artikel über ihre Fragmentlinks erreichbar.

Alle fünf Texte bestimmen über gemeinsame Grid-Zeilen den Platz oberhalb des Grossbildes. Intrinsische Masse und responsive 3:2-Flächen reservieren den Platz für Grossbilder und Miniaturen. Die äusseren Studioflächen aller fünf WebPs laufen in den gemessenen Seitenhintergrund `#100e0c` aus. Die Bearbeitung verwendet ImageGen für die Randbereiche und das jeweilige Original für Motiv und Bodenkontakt.

Unter der Liste bedienen Start und Pause den Zehn-Sekunden-Rundgang. Balken und Wechsel verwenden denselben Endzeitpunkt. Manuelle Auswahl und Pause bleiben bestehen, bis Start aktiviert wird. Bei reduzierter Bewegung beginnt der Rundgang pausiert und lässt sich mit ruhendem Balken bewusst starten.

### Getestet

Lokale Abnahme am 27.11.2026 mit dem Ü11-Playwright-Aufbau unter Linux:

- Chromium 159.0.8154.6, Firefox 159.0 und WebKit 27.2 bei 320, 768, 1024 und 1440 CSS-Pixeln, jeweils 900 px hoch. Alle 60 Auswahlen zeigten genau das richtige Projekt, den passenden Hash und den Fokus auf dem Listenlink. Scrollposition, Archivüberschrift, Bildoberkante und Bildmasse blieben je Browser und Breite gleich. Kein horizontaler Überlauf. Firefox bei 320 px erreichte nach jedem der fünf Erstklicks ab frischem Laden 320/320 px für Client- und Scrollbreite.
- Grossbilder bei 320 und 1440 px sowie Desktop-Miniaturen aller fünf Motive in allen drei Engines visuell geprüft. Die Bildflächen massen bei den vier Breiten 288 × 192, 464 × 309,3, 640 × 426,7 und 704 × 469,3 px. Motive vollständig, Gehäusefüsse, Reflexe und vordere Brettkante sichtbar. Die mobilen Miniaturen bleiben ausgeblendet.
- Enter, wiederholte Auswahl, mobiler Detailsprung mit Fokus am Titel, Direktlink, Neuladen und Verlauf in allen drei Engines geprüft. Chromium zusätzlich mit Strg-Klick in neuem Tab, ohne JavaScript und mit emuliertem Touch geprüft. Bei 200 % Grundschrift passten alle fünf Textblöcke oberhalb der stabilen Bildfläche. Beim verzögerten Laden der Homelab-Datei blieben Bildanfang, Bildmasse und Position des folgenden Abschnitts gleich.
- Chromium in Echtzeit: Dashboard blieb nach manueller Wahl und Verlassen des Katalogs 20 s sichtbar. Nach Start war bei 9,6 s weiterhin Dashboard ausgewählt, nach 10,013 s erschien Escape the Tide. Fokus und Scrollposition blieben erhalten, der Hash war `#projekte` und die History-Länge blieb gleich.
- Explizite Pause, Start per Tastatur, Hover, Fokus, Rückkehr ins Sichtfeld sowie Aktivieren reduzierter Bewegung und bewusster Neustart mit ruhendem Balken geprüft. In einem tatsächlich verborgenen Chromium-Tab blieb die Auswahl über 10,5 s erhalten. Nach Rückkehr war sie nach 9,5 s noch gleich, nach 10,3 s erschien das nächste Projekt.
- Zusatzbefund im headless WebKit-Aufbau bei 320 px: Der separate Textlink aus «Skills» zu PlantBuddy hatte bereits auf `e017410` eine gemessene Höhe von 0 px. Sein Tastatursprung funktioniert, der Mausklick auf diesen externen Einstieg bleibt in diesem Aufbau offen. Alle fünf Links der Archivliste waren per Maus bedienbar.

### Korrigiert

#### Korrektur der Trefferfläche für Skills-Projektlinks

Auf `b4b69fd` in WebKit 27.2 bei 320 × 900 CSS-Pixeln reproduziert. Bei aktivem Dashboard wurde der Skills-Link «Zum Projekt PlantBuddy» ins Sichtfeld gescrollt. Link und Text lieferten mit `getClientRects()` jeweils 193,28 × 0 px. Am sichtbaren Schriftzug (21, 450) traf `elementFromPoint()` den Absatz. Ein Mausklick an dieser Stelle liess Dashboard aktiv. Enter zeigte PlantBuddy an. In Chromium 159.0.8154.6 und Firefox 159.0 funktionierten beide Eingaben bereits vor der Korrektur.

Die beiden Skills-Links erhalten mit `.skill a { display: inline-block; }` eine Trefferfläche in Zeilenhöhe. In WebKit misst der PlantBuddy-Link nun 193,28 × 25,59 px. Obwohl der Textbereich weiterhin 0 px Höhe meldet, trifft dieselbe Koordinate jetzt den Link. Über den jeweiligen Skills-Link liessen sich PlantBuddy und Homelab in allen drei Engines ab Dashboard per Mauskoordinaten und per Tab/Enter öffnen. Projekthash, aktive Auswahl und sichtbarer Titel stimmten in allen zwölf Fällen. Der 3-px-Fokusrahmen war bei beiden Links in allen Engines sichtbar. Der lokale Firefox-Aufbau zeigte Ersatzglyphen. Die Prüfung mit echtem Screenreader (Schritt 4.2) und der Test auf Touch-Hardware bleiben separat offen.

### Offen

- Offen bleiben echte Touch-Eingabe auf Hardware und Schritt 4.2, die separate manuelle Screenreader-Prüfung.

## Überarbeitung Ü11 – Integration und Dokumentation

### Geändert

README auf fünf Projekte und Rundgang aktualisiert, überholte CSS-Regeln für Filter und Karten entfernt.

### Getestet

Unter /portfolio-page/ in QtWebEngine 5.15.2 (Chromium 83) alle fünf Projekte bei 320, 768, 1024 und 1440 px ausgewählt: passender Artikel sichtbar, kein horizontaler Dokumentüberlauf. Direktaufruf #dashboard und Wechsel von Escape the Tide zu PlantBuddy nach Neustart geprüft. Zusätzlich alle lokalen Ressourcenpfade, internen Sprungziele und WebP-Dateien geprüft.

Lokale Abnahme am 27.11.2026 mit Playwright 1.65.1 unter Linux (headless):

- Chromium 159.0.8154.6, Firefox 159.0 und WebKit 27.2: Bei 320, 768, 1024 und 1440 px liessen sich alle fünf Projekte per Klick auswählen. Jeweils genau der passende Artikel war sichtbar und der zugehörige Link als aktiv markiert.
- Chromium und WebKit blieben bei allen Breiten ohne horizontalen Dokumentüberlauf. In Firefox war das Dokument bei 320 px nach jeder der fünf Auswahlen 520 px breit. Der Überlauf war im zweiten Durchlauf reproduzierbar. Bei 768, 1024 und 1440 px trat er nicht auf.
- Sichtprüfung in allen drei Engines: Alle fünf Objektmotive waren in den Grossansichten bei 320 und 1440 px sowie in den fünf Desktop-Miniaturen vollständig sichtbar.
- Chromium bei 1440 px: Dashboard per Mausklick gewählt und den Zeiger aus dem Projektbereich bewegt. Nach 20 Sekunden war Dashboard weiterhin sichtbar. Nach Klick auf «Rundgang starten» wurde Dashboard nach 10,0003 Sekunden durch Escape the Tide ersetzt.

### Korrigiert

#### Korrektur des Firefox-Überlaufs

Auf Stand `6b9fbf0` lag der Überlauf bereits vor dem ersten Klick vor. In Firefox 159.0 waren im ursprünglichen lokalen Testaufbau bei 320 CSS-px nur 288 px Inhaltsbreite verfügbar. Lange Wörter ohne innere Umbruchstelle bestimmten die Mindestbreite der Grid-Spalten. Die einzelne `1fr`-Spalte von `.skill-list` wurde bei automatischer Mindestbreite der Grid-Elemente 504 px breit. Ihre rechte Kante lag bei 16 + 504 = 520 px. Auch der Textblock im Einstieg reichte bis 496 px. Mit dem zusätzlichen Datenpfad der temporären Browserlaufzeit (`XDG_DATA_DIRS`) passte das ursprüngliche Layout in 320 px.

In `css/styles.css` erlaubt `overflow-wrap: anywhere` am Body einen Umbruch innerhalb eines Wortes, wenn es sonst zu breit wäre. Diese Umbruchstellen zählen bei der Berechnung der Mindestbreite.

| Firefox 159.0 bei 320 px | Vorher: clientWidth / scrollWidth | Nachher: clientWidth / scrollWidth |
|---|---|---|
| Vor der ersten Auswahl | 320 / 520 | 320 / 320 |
| Nach PlantBuddy, Homelab, Portal Islands, Dashboard und Escape the Tide (je einzeln gemessen) | 320 / 520 | 320 / 320 |

Nachprüfung mit Chromium 159.0.8154.6, Firefox 159.0 und WebKit 27.2 bei 320, 768, 1024 und 1440 CSS-px: In allen 60 Auswahlen war genau der passende Artikel sichtbar und der zugehörige Link aktiv. `clientWidth` und `scrollWidth` entsprachen jeweils der Viewportbreite. Die Sichtkontrolle aller fünf Grossansichten bei 320 und 1440 px sowie der fünf Miniaturen bei 1440 px zeigte in allen drei Engines vollständige Motive.

### Offen

Schritt 4.2 bleibt für die separate Screenreader-Prüfung offen.

## Überarbeitung Ü10 – Automatischer Projektrundgang

### Neu

Sichtbare Projekte wechseln alle zehn Sekunden. Manuelle Auswahl, Direktlinks und Tastaturfokus pausieren dauerhaft bis zum bewussten Neustart. Bei reduzierter Bewegung startet der Katalog pausiert.

## Überarbeitung Ü9 – Projektkatalog

### Neu

Fünf Projekte mit direkter Auswahl, Objektbildern und stabilen Sprungzielen. Ohne JavaScript sind alle fünf Artikel lesbar.

### Entfernt

Der Kategorienfilter entfällt.

## Überarbeitung Ü8 – Grundlayout und Seiten

### Geändert

Start, Skills, Profil und Hobbys im Archivstil gestaltet. Aktiver Navigationspunkt beim Scrollen, bestehender Projektfilter und Sprungziele erhalten.

## Überarbeitung Ü7 – Projektgrafiken

### Neu

Fünf vollständige Objektmotive als WebP für die gemeinsame Nutzung in Miniatur und Detail vorbereitet.

## 2026-11-25 – Arbeitspaket 4.1 – Browser-Kompatibilität

### Prüfumfang

- Die Seite ist in drei Browser-Engines getestet: Chromium, Firefox und WebKit. Grundlage ist der lokale Stand nach Ü6 (`eac0c35`).
- Es wurde kein Darstellungs- oder Funktionsfehler der Seite gefunden. Code (`index.html`, `css/styles.css`, `js/main.js`) und README sind unverändert.
- Fehlschläge in den ersten Läufen gehen auf die Testumgebung oder auf zu frühe Messungen zurück. Sie sind unten unter «Befunde» einzeln erklärt.

### Getestete Browser und Engines

Alle Tests liefen lokal mit `http-server` (wie im README beschrieben) und Playwright 1.49.1 unter Linux, headless:

| Browser bzw. Engine | Version | Hinweis |
|---|---|---|
| Chromium | 131.0.6778.33 | Playwright-Build |
| Firefox | 132.0 | Playwright-Build |
| WebKit | 18.2 | Playwright-Build (WPE). Entspricht der Engine von Safari 18.2, ist aber kein Safari. |

Echtes Safari ist nicht verfügbar, weil die Testumgebung kein macOS oder iOS hat.

### Getestet

**Neue Testreihe für 4.1**, in jeder Engine bei 320, 768, 1024 und 1440 px, zusätzlich bei 375 × 700 px:

- **Laden und Darstellung:**
  - `styles.css` und `main.js` laden mit HTTP 200. CSS ist angewendet, und JavaScript läuft (Filter eingeblendet, Jahr im Footer).
  - Keine Konsolenfehler und keine fehlgeschlagenen Anfragen.
  - Kein horizontaler Überlauf.
  - Alle fünf Navigationslinks liegen im Fenster. Navigation und Kartentext haben mindestens 16 px.
  - Kopfzeile unter 768 px statisch, ab 768 px fixiert und höchstens 52 px hoch.
- **Karten:** Bei 1024 und 1440 px stehen beide Karten nebeneinander, bei 320 und 768 px untereinander. Nach dem Filtern nutzt die einzelne Karte die volle Rasterbreite, zum Beispiel 1088 px bei 1440 px.
- **Filter:**
  - Per Klick zeigen «Studium», «Praxis» und «Alle» die richtigen Karten.
  - Genau eine Schaltfläche hat `aria-pressed="true"`, und nur sie ist fett und unterstrichen.
  - Die Trefferzahl stimmt («1 von 2» bzw. «2 von 2 Projekten angezeigt»), auch ohne Überlauf nach dem Filtern.
- **Tastatur:**
  - Tab erreicht «Alle». Tab + Enter wählt «Studium», Tab + Leertaste «Praxis», Shift+Tab + Leertaste wieder «Alle».
  - Der Fokus bleibt auf der Schaltfläche, und der Fokusrahmen ist mindestens 2 px breit.
- **Fokusrahmen bei 375 × 700 px:** Tab und Shift+Tab über alle drei Filter-Schaltflächen. Der Rahmen liegt in allen drei Engines vollständig im Fenster.
- **Sprunglink:** Er wird mit dem ersten Tab sichtbar fokussiert. Enter setzt `#main` und den Fokus auf `main`.
- **Skills-Links:**
  - «Zum Projekt PlantBuddy» bei Filter «Praxis» und «Zum Projekt Homelab» bei Filter «Studium», je per Klick und per Enter.
  - Der Filter springt auf «Alle», das Fragment ist gesetzt, und die Karte liegt 16–18 px unter der Kopfzeile bzw. dem Fensterrand.
- **Direktaufruf in einem neuen Tab:** `#plantbuddy` und `#homelab` mit und ohne JavaScript. Das Ziel liegt 16–18 px unter der Kopfzeile bzw. dem Fensterrand, nie darunter.
- **Ohne JavaScript:**
  - Die Filterleiste ist verborgen, keine Schaltfläche sichtbar, beide Karten sichtbar, kein Überlauf.
  - Sprunglink und beide Skills-Links funktionieren, Ziele 16–18 px unter der Kopfzeile bzw. dem Fensterrand.
- **Sichtprüfung der Screenshots in Firefox und WebKit:**
  - ganze Seite bei 320 und 1440 px;
  - Filter «Studium» bei 1440 px;
  - Fokus auf «Studium» bei 375 × 700 px.

**Bestehende Testreihen aus Ü1 bis Ü5**, ohne Änderung an den Prüfungen in Firefox und WebKit wiederholt:

| Testreihe | Chromium (Ü5) | Firefox 132 | WebKit 18.2 |
|---|---|---|---|
| Neue Reihe 4.1 | 202/202 | 202/202 (2 Läufe) | 202/202 (2 Läufe) |
| Ü1 Kopfzeile, Tab/Shift+Tab, Sprünge | 1383/1383 | 1393/1393 | 1383/1383 in 1 von 3 Läufen, sonst 1381/1383 (Befund 2) |
| Ü2 PlantBuddy, Filter, Sprungziele | 144/144 | 144/144 | 141/144 (Befund 3) |
| Ü3 Navigation | 112/112 | 112/112 | 112/112 |
| Ü4 Texte, Links | 79/79 | 79/79 | 79/79 |
| Ü5 Layout, Fokusrahmen | 125/125 | 125/125 | 120/125 (Befund 4) |

In Firefox zählt die Ü1-Reihe 1393 Prüfungen. Nach dem letzten Link springt der Fokus dort nicht zum Sprunglink zurück, sondern bleibt headless auf «Zum Projekt Homelab». Dieser Link wird darum mehrfach gemessen. Die Tab-Reihenfolge ist in allen Engines gleich.

### Befunde

1. **Firefox ohne Schriften (Testumgebung):**
   - Im ersten Lauf zeigte Firefox bei 320 px 97 px horizontalen Überlauf. Zwischen 768 und 816 px brach die Kopfzeile auf zwei Zeilen um, mit 84 px Höhe.
   - Ursache: Die Content-Sandbox von Firefox blockiert den Zugriff auf die Schriften, die in dieser Testumgebung ausserhalb der Systemordner liegen. Ohne Schrift war jede Schriftfamilie doppelt so breit wie in Chromium.
   - Mit abgeschalteter Sandbox (`MOZ_DISABLE_CONTENT_SANDBOX=1`, nur für den Test) nutzt Firefox dieselbe Schrift wie Chromium, und alle Reihen bestehen. Kein Fehler der Seite.
2. **WebKit, Shift+Tab bei 1440 px:**
   - In einem von drei Ü1-Läufen lag «Zum Projekt PlantBuddy» bei der Messung oberhalb des Fensters.
   - Isoliert nachgestellt in 25 Durchläufen: einmal falsch bei einer Messung direkt nach dem Tastendruck, nach 500 ms immer vollständig sichtbar.
   - WebKit scrollt beim Fokus asynchron, die Ü1-Reihe misst ohne Wartezeit. Chromium und Firefox zeigten es in 25 Durchläufen nie.
   - Die Reihe 4.1 wartet, bis die Scrollposition stabil ist, und besteht.
3. **WebKit und Chromium, Direktaufruf mit Fragment:**
   - Beim Laden mit `#plantbuddy` scrollen beide Engines sanft (`scroll-behavior: smooth`). Die Ü2-Reihe misst schon nach 100 ms, dann liegt das Ziel noch 135–173 px zu tief.
   - Nach rund 400 ms liegt es bei 16–18 px. Mit `prefers-reduced-motion: reduce` springt die Seite sofort.
   - Firefox springt beim Laden ohne Animation. Kein Fehler.
4. **WebKit, Zeichen pro Zeile:**
   - WebKit berechnet `65ch` als 661,7 px statt 650 px, weil die Ziffer «0» in seiner Schriftmetrik etwas breiter ist.
   - Darum passt der PlantBuddy-Text bei 768 px und als gefilterte Einzelkarte bei 1440 px auf 3 statt 4 Zeilen, im Schnitt 75 Zeichen pro Zeile. Die Ü5-Reihe erwartet höchstens 70.
   - Die Begrenzung wirkt wie vorgesehen. Die Schwelle ist eine Faustregel, darum keine Änderung.

### Konzepte für die Prüfung

- **Browser-Engines:**
  - Chromium (Blink), Firefox (Gecko) und Safari (WebKit) rendern unabhängig voneinander.
  - Playwright-WebKit testet die Engine von Safari, aber nicht Safari selbst: Bedienoberfläche, macOS-Schriften und Einstellungen fehlen.
- **Einheit `ch`:** die Breite der Ziffer «0» der verwendeten Schrift. Sie hängt von Schrift und Engine ab.
- **Asynchrones Fokus-Scrollen und sanftes Scrollen:** Automatisierte Tests müssen warten, bis die Scrollposition stabil ist, sonst messen sie Zwischenstände.
- **Testumgebung vs. Seite:** Abweichungen erst auf ihre Ursache prüfen, bevor man den Code ändert. Hier lag sie bei den Schriften der Testumgebung und beim Messzeitpunkt.

### Offen

- **Echtes Safari auf macOS und iOS:** nicht geprüft. Zu beachten: Safari springt mit Tab standardmässig nicht zu Links, das braucht Option+Tab oder eine Einstellung. Ausserdem den Fokusrahmen und die Zeilenlänge mit der Systemschrift prüfen.
- **Desktop-Versionen von Firefox und Chrome:** nur die Playwright-Builds headless unter Linux mit DejaVu Sans geprüft, nicht mit den Systemschriften von Windows (Segoe UI) oder macOS.
- **Live-Seite:** In 4.1 nur lokal getestet. Der Commit ist nicht gepusht.
- **Manueller Screenreader-Test** (unter anderem die Ansage von `aria-pressed` und der Statusmeldung) folgt in Arbeitspaket 4.2.
- Unverändert offen aus Ü6: Textumbruch in «Hobbys», PlantBuddy-Inhalte, Studienbezeichnung und öffentlicher Kontaktweg.

## 2026-11-25 – Überarbeitung Ü6 – Dokumentation aktualisieren

### Geändert

- **README, Abschnitt «Technologien»:**
  - CSS: `scroll-margin-top` ersetzt durch `scroll-padding-top` für Sprungziele. Ergänzt: `position: sticky` gilt für die Kopfzeile ab 48rem, `repeat(auto-fit, minmax())` für die Projektkarten.
  - JavaScript: Das ES-Modul steuert den Projektfilter (`dataset`, `hidden`, `aria-pressed`, Statusmeldung mit `role="status"`) und die Jahresanzeige im Footer.
- **README, Abschnitt «Struktur»:** `js/main.js` heisst jetzt «JavaScript-Modul (Projektfilter, Jahr im Footer)».
- Kurze Gliederung, Live-Link, lokaler Startbefehl und relativer Link zum Changelog sind unverändert.
- **Changelog:** Erledigte offene Punkte in älteren Einträgen sind durchgestrichen und mit dem erledigenden Paket ergänzt. Historische Angaben und Testergebnisse sind unverändert.
- Code (`index.html`, `css/styles.css`, `js/main.js`) ist unverändert.

### Warum

- Die README beschrieb noch den Stand vor Arbeitspaket 3.2 und Ü1: kein Projektfilter, `scroll-margin-top` statt `scroll-padding-top`.
- Offene Punkte, die längst erledigt sind, verdecken die tatsächlich offenen.

### Veröffentlichung

- Laut Git-Stand sind die Commits von Ü1 bis Ü5 (`ccf899a` bis `e882dc0`) in `origin/main` enthalten, ebenso alle früheren Arbeitspakete. Die Tests in den Einträgen Ü1 bis Ü5 bleiben lokale Tests.
- Nach dem Push wurden die Testreihen aus Ü1 bis Ü5 gegen die Live-Seite ausgeführt, alle bestanden: Ü1 1383, Ü2 144, Ü3 112, Ü4 79, Ü5 125 Prüfungen.

### Getestet

- **Abgleich mit dem Code:**
  - `scroll-padding-top` steht in `css/styles.css` auf `html`, ab 48rem mit Kopfzeilenhöhe. `scroll-margin-top` kommt im Code nicht mehr vor.
  - `position: sticky` steht nur in der Media Query ab 48rem.
  - Das Kartenraster nutzt `repeat(auto-fit, minmax(min(100%, 24rem), 1fr))`.
  - `js/main.js` enthält den Filter mit `dataset.category`, `hidden`, `aria-pressed` und Statusmeldung. Das Element mit `role="status"` steht in `index.html`. Ausserdem setzt das Modul das Jahr im Footer.
- **Links:** Der relative Link `CHANGELOG.md` in der README zeigt auf eine vorhandene Datei. Das Changelog enthält keine relativen Links.
- `git diff --check` ohne Befund.
- Kein Browsertest, weil sich nur Dokumentation ändert.

### Offen

- **Hobbys:** Bei 1440 px steht wegen der 65ch-Grenze «gerne.» allein auf der zweiten Zeile. Der Text bleibt wie in Ü4 festgelegt.
- **PlantBuddy:** persönlicher Beitrag, Anforderungsbeispiel mit Prüfkriterium, veröffentlichbarer Beleg mit Freigabe des Teams. Siehe Ü2.
- **Profil:** genaue Studienbezeichnung nicht bestätigt, öffentlicher Kontaktweg fehlt. Siehe Ü3.
- **Bewusst nicht vereinheitlicht:** «Kundenbetreuer für Business Software» im Einstieg und «Kundenbetreuer Business Software» in «Über mich». Siehe Ü4.
- **Arbeitspaket 4:** Tests in Firefox und Safari sowie ein manueller Screenreader-Test, unter anderem die Ansage von `aria-pressed` und der Statusmeldung.

## 2026-11-23 – Überarbeitung Ü5 – Karten und Abstände abstimmen

### Geändert

- **Projektkarten:**
  - Das Raster nutzt `repeat(auto-fit, minmax(min(100%, 24rem), 1fr))`.
    - Ab rund 1024 px stehen beide Karten nebeneinander, darunter untereinander.
    - Nach dem Filtern nutzt die einzelne sichtbare Karte die volle Breite, ohne leere Spalte.
  - Die Klasse `card-case` mit `grid-column: 1 / -1` ist entfernt (HTML und CSS).
- **Einheitlicher Kartenkopf:**
  - Titel und Kategorie stehen enger zusammen (`--space-xs`), die Kurzbeschreibung folgt mit `--space-m`.
  - Das letzte Element einer Karte hat keinen Aussenabstand mehr, dadurch sind Innenabstand oben und unten gleich (je 33 px).
  - Die Karten einer Zeile werden gleich hoch, Karten untereinander dürfen unterschiedlich hoch sein.
- **Zeilenlänge:** Fliesstext in Projektkarten sowie in «Über mich» und «Hobbys» ist mit `max-inline-size: 65ch` begrenzt. Karten und Abschnitte bleiben breit.
- **Abstände:**
  - Der Einstieg hat unten nur noch `--space-m`. Der Abstand vom Knopf «Projekte ansehen» zur Überschrift «Projekte» ist dadurch kleiner: 48 px statt 96 px mobil, 80 px statt 128 px ab 768 px.
  - Neue Klasse `section-compact` für «Über mich» und «Hobbys»: ab 768 px Innenabstand `--space-l` (32 px) statt `--space-xl` (64 px).

### Korrigiert

- **Fokusrahmen der Filter-Schaltflächen:**
  - Der Rahmen liegt bei `:focus-visible` innen (`outline-offset: -3px`) statt 3 px ausserhalb.
  - Ein weisser Innenstreifen (`box-shadow: inset`) trennt ihn von der grünen Füllung der aktiven Auswahl.
  - Zusätzlich lässt `scroll-margin-block: var(--space-m)` etwas Luft zum Fensterrand, wenn der Browser beim Fokus scrollt.
- Texte und Filterlogik sind unverändert.

#### Befund zum Fokusrahmen

- Nachgestellt bei 375 × 700 px vor der Änderung: Beim Vorwärts-Tabben lag die Unterkante aller drei Filter-Schaltflächen genau am Fensterrand (700 von 700 px). Der Fokusrahmen (3 px Breite plus 3 px Abstand) ragte 6 px darüber hinaus.
- Kein Container schneidet ab: Kein Vorfahre hat ein `overflow` ausser `visible`. Ursache ist der Fensterrand. Chromium scrollt beim Fokus nicht, solange die Schaltfläche selbst vollständig sichtbar ist, und berücksichtigt dabei weder den Rahmen ausserhalb noch `scroll-margin`.
- Varianten verglichen mit Fensterhöhen 560–760 px in 1-px-Schritten, Breite 375 und 768 px, Tab und Shift+Tab (je 603 Fokusschritte):

  | Variante | Abgeschnittene Fokusschritte bei Tab |
  |---|---|
  | alter Stand | 156 von 603, bis 7 px |
  | nur `scroll-margin` | 18 von 603, bis 6 px |
  | Rahmen innen plus `scroll-margin` | 0 |

  Bei Shift+Tab gab es in allen Varianten 0 abgeschnittene Schritte.

### Warum

- **Kartenraster:** Mit gleich aufgebauten Karten nebeneinander lassen sich die Projekte leichter vergleichen. Eine gefilterte Einzelkarte soll keine leere Spalte hinterlassen.
- **Zeilenlänge:** Zeilen mit über 100 Zeichen (vorher bis 112 in den Karten, 120 in «Über mich» bei 1440 px) sind schwer zu lesen.
- **Abstände:** Abschnitte mit einem Satz brauchen keine 64 px Innenabstand.
- **Fokusrahmen:** Ein Fokusindikator muss vollständig sichtbar sein. Liegt er innerhalb der Schaltfläche, ist er sichtbar, sobald die Schaltfläche es ist.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless):

- **Layout bei 320 × 800, 375 × 700, 767, 768 und 1440 px, jeweils in den Filteransichten «Alle», «Studium» und «Praxis»** (125 Prüfungen, alle bestanden):
  - Kein horizontaler Überlauf, Karten nie breiter als das Raster, Kartenabstände einheitlich (oben und unten je 33 px).
  - Höchstens 65–70 Zeichen pro Zeile in Karten und «Über mich», zum Beispiel bei 1440 px rund 45/47 Zeichen in den Karten und rund 60 in «Über mich».
  - Bei «Studium» und «Praxis» nutzt die einzelne Karte die volle Rasterbreite (1440 px: 1088 px).
- **Tastatur bei 320, 375 × 700 und 768 px:**
  - Tab und Shift+Tab erreichen alle drei Filter-Schaltflächen, und der Fokusrahmen liegt jeweils vollständig im sichtbaren Bereich, auch unter der fixierten Kopfzeile.
  - Enter auf «Studium» und Leertaste auf «Praxis» filtern korrekt, der Fokus bleibt auf der Schaltfläche.
  - Fokussierte, nicht aktive Schaltfläche (weiss mit orangem Rahmen) und aktive Auswahl (grün gefüllt, fett, unterstrichen, ohne Rahmen) unterscheiden sich.
- **Höhen-Sweep:** Ergebnisse siehe Befund oben, insgesamt 2412 Fokusschritte für die neue Lösung, keiner abgeschnitten.
- **Sichtprüfung:**
  - ganzseitiger Screenshot bei 1440 px;
  - Filterleiste bei 375 px mit Fokus auf einer nicht aktiven Schaltfläche;
  - Fokus auf der aktiven Schaltfläche «Alle» (oranger Rand, weisser Innenstreifen, grüne Füllung).
- **Regression:**
  - Ü1: 1383 Prüfungen, unter anderem Kopfzeile, Tab/Shift+Tab, Sprungziele und Projektlinks bei aktivem Filter.
  - Ü2: 144 Prüfungen, unter anderem beide Karten und Sprungziele ohne JavaScript bei 320, 768 und 1440 px.
  - Ü3: 112 Prüfungen.
  - Ü4: 79 Prüfungen, unter anderem Texte und Sprunglinks ohne JavaScript bei 320 px.
  - Alle bestanden.
- **Nicht geprüft:** Firefox, Safari, Screenreader (folgt in Arbeitspaket 4).

### Konzepte für die Prüfung

- **`repeat(auto-fit, minmax(min(100%, 24rem), 1fr))`:** responsives Raster ohne Media Query. `auto-fit` lässt leere Spuren wegfallen, `min(100%, …)` verhindert Überlauf auf schmalen Bildschirmen.
- **`max-inline-size: 65ch`:** begrenzt die Zeilenlänge relativ zur Schriftgrösse.
- **Fokus-Scrollen:** Browser scrollen fokussierte Elemente nur ins Bild, wenn ihr Rahmenkasten nicht sichtbar ist. Ein Fokusrahmen ausserhalb (`outline-offset` positiv) kann dabei abgeschnitten werden.
- **WCAG 2.2, 2.4.7 «Focus Visible»:** Der Fokus ist sichtbar und unterscheidet sich vom ausgewählten Zustand.

### Offen

- In «Hobbys» steht bei 1440 px wegen der 65ch-Grenze das Wort «gerne.» allein auf der zweiten Zeile. Der Text bleibt wie in Ü4 festgelegt.
- ~~Die README-Aktualisierung (Technologien und Struktur) folgt in Ü6.~~ Erledigt in Ü6.
- Die abschliessenden Tests in Firefox, Safari und mit Screenreader folgen in Arbeitspaket 4.

## 2026-11-23 – Überarbeitung Ü4 – Texte straffen

### Geändert

Fünf Texte angepasst. Die Projektbeschreibungen von PlantBuddy (Ü2) und Homelab bleiben unverändert.

- **Einstieg:** «Ich arbeite als Kundenbetreuer für Business Software. Hier zeige ich zwei Projekte aus Studium und Praxis: das App-Konzept PlantBuddy und mein Homelab.» Der Link «Projekte ansehen» bleibt.
- **Skill «Kundenbetreuung und Softwareverkauf»:** «Erfahrung in der Betreuung von Kundinnen und Kunden und im Verkauf von Software.»
- **Skill «Virtualisierung und Netzwerksegmentierung»:** «Praktische Erfahrung mit Proxmox und der Trennung von Netzbereichen im eigenen Homelab.»
- **Über mich:** «Ich komme aus dem kaufmännischen Bereich und arbeite heute als Kundenbetreuer Business Software bei der Informaticon AG.»
- **Hobbys:** «Im Nachwuchs der LV Thun war ich im Sprint aktiv. Heute wandere und reise ich gerne.»

### Warum

- Der alte Einstieg sprach von «baue eigene Projekte», obwohl PlantBuddy ein Konzept ist. «Segmentiertes Homelab» ging tiefer ins Setup als nötig. Der neue Einstieg sagt, was die Seite zeigt.
- Wiederholungen entfernt:
  - Der Skill zu Kundenbetreuung nannte die heutige Stelle, die schon in «Über mich» steht.
  - Der Skill zur Virtualisierung wiederholte den Homelab-Text fast wörtlich.
  - «Über mich» wiederholte Kundenbetreuung und Softwareverkauf aus den Skills.
- Der Hobbys-Satz liest sich flüssiger.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1440 px mit JavaScript sowie bei 320 px ohne JavaScript. Insgesamt 79 Prüfungen, alle bestanden:

- **Texte:** Alle fünf neuen Texte stimmen wörtlich. Die Projekttexte von PlantBuddy und Homelab sind unverändert. Die alten Formulierungen sind nicht mehr vorhanden, und nirgends steht ein Eszett.
- **Umbrüche und Lesbarkeit:** kein horizontaler Überlauf, kein Absatz breiter als sein Container, Lead weiterhin 18 px. Sichtprüfung des ganzseitigen Screenshots bei 320 px.

  | Breite | Einstieg | Skill Kundenbetreuung | Skill Virtualisierung | Über mich | Hobbys |
  |---|---|---|---|---|---|
  | 320 px | 6 Zeilen | 3 Zeilen | 4 Zeilen | 5 Zeilen | 3 Zeilen |
  | 768 px | 3 Zeilen | 3 Zeilen | 3 Zeilen | 2 Zeilen | 1 Zeile |
  | 1440 px | 3 Zeilen | 2 Zeilen | 2 Zeilen | 1 Zeile mit rund 120 Zeichen | 1 Zeile |
- **Einstiegsknopf:** «Projekte ansehen» per Klick und per Enter führt zu `#projekte`, 17–18 px unter der Kopfzeile bzw. dem Fensterrand.
- **Skills-Links:** «Zum Projekt PlantBuddy» und «Zum Projekt Homelab» führen zur jeweiligen Karte (16–18 px).
- **Filter:**
  - «Studium», «Praxis» und «Alle» zeigen die richtigen Karten mit passender Statusmeldung.
  - Bei aktivem Filter «Praxis» führt der Skills-Link zu PlantBuddy und blendet die Karte wieder ein.
- **Ohne JavaScript bei 320 px:**
  - Filter verborgen, beide Karten sichtbar.
  - Einstiegsknopf und Skills-Links springen korrekt.
  - Der Sprunglink setzt den Fokus auf `main`.
  - Alle fünf Navigationslinks führen zu ihrem Ziel.
- **Keine Browserfehler.**
- **Regression:** Testreihen aus Ü1 (1383 Prüfungen), Ü2 (144) und Ü3 (112), alle bestanden.
- **Nicht geprüft:** Firefox, Safari, Screenreader (folgt in Arbeitspaket 4).

### Konzepte für die Prüfung

- **Texte als Ganzes lesen:** Jede Aussage steht an einer Stelle; Skills verweisen auf Projekte, statt sie zu wiederholen.
- **Inklusive Sprache:** «Kundinnen und Kunden» statt der rein männlichen Form.

### Offen

- **Offene Profilangaben (unverändert aus Ü3):** genaue Studienbezeichnung und ein öffentlicher Kontaktweg.
- **Bewusst nicht vereinheitlicht:** Der Einstieg sagt «Kundenbetreuer für Business Software», «Über mich» «Kundenbetreuer Business Software». Beide Formulierungen sind so vorgegeben.
- **In Ü5 (Layout):** Erledigt in Ü5.
  - ~~Zeilenbreiten, zum Beispiel «Über mich» bei 1440 px mit rund 120 Zeichen in einer Zeile;~~
  - ~~Kartenlayout und Abstände;~~
  - ~~der um 7 px abgeschnittene Fokusrahmen der Filter-Schaltflächen bei 375 × 700 px.~~

## 2026-11-23 – Überarbeitung Ü3 – Kontakt und Profil bereinigen

### Entfernt

- Ein für diese Seite bestätigter öffentlicher Kontaktweg liegt nicht vor. Deshalb sind der Abschnitt «Kontakt» (`#kontakt`) mit dem Satz «Ein beruflicher Profil-Link folgt in Kürze.» und der Navigationslink «Kontakt» gemeinsam entfernt.

### Geändert

- Die Meta-Beschreibung nennt «Kontakt» nicht mehr: «Portfolio von Alessandro: Projekte, Skills und Profil.»
- «Über mich» ist unverändert, weil die genaue Studienbezeichnung nicht bestätigt ist.
- Die Navigation hat jetzt fünf Einträge: Start, Projekte, Skills, Über mich, Hobbys. Letzter Abschnitt vor dem Footer ist «Hobbys».

### Warum

- Ein Abschnitt «Kontakt» ohne Kontaktweg verspricht etwas, das die Seite nicht einlöst.
- Ins Profil kommen nur bestätigte und freigegebene Angaben.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1440 px mit JavaScript sowie bei 320 px ohne JavaScript. Insgesamt 112 Prüfungen, alle bestanden:

- **Verweise:**
  - Die Navigation enthält genau Start, Projekte, Skills, Über mich und Hobbys.
  - Alle internen Links (`href="#…"`) zeigen auf eine vorhandene ID.
  - Keine externen Links.
  - Im HTML gibt es keinen Verweis mehr auf `kontakt`, auch in der Suche über `index.html`, `css/`, `js/` und `README.md`.
  - Im sichtbaren Text kommt «Kontakt» nicht mehr vor.
- **Tastatur:** Jeder Navigationslink ist per Tab erreichbar, sichtbar und hat einen Fokusrahmen. Enter setzt das passende Fragment und scrollt zum Ziel: Start, Projekte und Skills liegen 0–18 px unter der Kopfzeile bzw. dem Fensterrand. «Über mich» und «Hobbys» bleiben wegen des Seitenendes tiefer im Bild.
- **Ohne JavaScript bei 320 px:** Dieselben Navigationsprüfungen bestehen. Die Navigation bricht auf zwei Zeilen um und bleibt vollständig sichtbar (Sichtprüfung im Screenshot).
- **Übergang zum Footer:** «Hobbys» (Hintergrund `--color-bg-alt`) grenzt ohne Lücke an den Footer mit Trennlinie. Sichtprüfung bei 320 px mit und ohne JavaScript.
- **Ausserdem:** Überschriftenfolge ohne Sprünge, kein horizontaler Überlauf, keine Browserfehler und keine fehlgeschlagenen Anfragen.
- **Regression:**
  - Testreihe aus Ü1 ohne das entfernte Ziel `#kontakt`: 1383 Prüfungen, alle bestanden.
  - Testreihe aus Ü2: 144 Prüfungen, alle bestanden. Es sind weniger Prüfungen, weil die Überschrift «Kontakt» wegfällt.
- **Nicht geprüft:** Firefox, Safari, Screenreader (folgt in Arbeitspaket 4).

### Konzepte für die Prüfung

- **Keine toten Sprungziele:** Abschnitt und Navigationslink werden gemeinsam entfernt, danach wird nach Verweisen auf die alte ID gesucht.
- **Sequenzielle Fokusnavigation:** Tab folgt der Reihenfolge im DOM. Ein Sprung per Enter verschiebt den Startpunkt für den nächsten Tab.

### Offen

Fehlende Profilangaben. Sie werden erst ergänzt, wenn sie bestätigt und zur Veröffentlichung freigegeben sind, und ersetzen die entsprechenden offenen Punkte aus Arbeitspaket 1 und 2.3:

- **Öffentlicher Kontaktweg:** zum Beispiel ein beruflicher Profil-Link. Danach den Abschnitt «Kontakt» mit verständlichem Linktext und den Navigationslink wieder ergänzen.
- **Genaue Studienbezeichnung:** danach in «Über mich» ergänzen.

Weitere offene Punkte:

- Die README erwähnt keinen Kontaktabschnitt, dort ist nichts anzupassen. ~~Ihre Technologieliste wird in Überarbeitungspaket 5 aktualisiert.~~ Erledigt in Ü6.

## 2026-11-23 – Überarbeitung Ü2 – PlantBuddy auf belegte Inhalte kürzen

### Geändert

- Die PlantBuddy-Karte zeigt nur noch Titel, Label «Studienprojekt · Teamkonzept» und eine Kurzbeschreibung: «PlantBuddy entstand im Modul WPR1 als Teamkonzept für eine App, mit der WGs und Büros die gemeinsame Pflanzenpflege organisieren können. Im Team erarbeiteten wir den Projektauftrag, die Systemziele und die Grobanforderungen.»

### Entfernt

- Entfernt sind:
  - die vier Unterabschnitte (Ausgangslage, Mein Beitrag, Von der Ausgangslage zur Anforderung, Ergebnis und Beleg);
  - die drei sichtbaren Platzhalter;
  - die Ankündigung des fehlenden Anforderungsbeispiels.
- Unverändert bleiben die ID `plantbuddy`, `data-category="studium"`, der Skills-Link «Zum Projekt PlantBuddy» und die Klasse `card-case`.
- In `css/styles.css` sind die dadurch ungenutzten Regeln entfernt: `.case-grid`, `.case-step` (auch in den Media Queries 48rem und 64rem) und `.placeholder`. `.card-case` bleibt, weil beide Karten sie nutzen. Das gemeinsame Kartenlayout folgt in Ü5.

### Warum

- Öffentlich sichtbare Platzhalter und ein angekündigtes, aber fehlendes Beispiel wirken unfertig.
- Die Karte zeigt nur, was belegt ist. Fehlende Inhalte werden erst ergänzt, wenn sie vorliegen und freigegeben sind.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1440 px, jeweils mit und ohne JavaScript. Insgesamt 150 Prüfungen, alle bestanden:

- **Inhalt:** Der Kurzbeschreibungstext stimmt wörtlich, Label und Kategorie sind unverändert, kein Platzhalter und keine Ankündigung mehr im Seitentext.
- **Überschriften:** genau eine `h1`, Folge ohne Sprünge (h1 → h2 → h3), keine `h4` mehr.
- **Lesbarkeit:** Text 16 px in der normalen Textfarbe.
  - Bei 320 px: 9 Zeilen mit rund 25 Zeichen, Kartenhöhe 413 px statt vorher 1734 px.
  - Bei 768 px: 3 Zeilen mit rund 75 Zeichen.
  - Bei 1440 px: 2 Zeilen mit rund 112 Zeichen.
  - Sichtprüfung der Screenshots bei 320 und 1440 px.
- **Kein horizontaler Überlauf** und keine Browserfehler.
- **Filter:**
  - «Studium» zeigt nur PlantBuddy, «Praxis» nur Homelab, «Alle» beide. `aria-pressed` und die Statusmeldung («1 von 2» bzw. «2 von 2 Projekten angezeigt») stimmen.
  - Bei aktivem Filter «Praxis» führt der Skills-Link zu PlantBuddy, per Klick und per Enter: Der Filter springt auf «Alle», die Karte ist sichtbar und liegt 16–18 px unter der Kopfzeile bzw. dem Fensterrand, das Fragment ist `#plantbuddy`.
- **Ohne JavaScript:** Filter verborgen, beide Karten sichtbar. `#plantbuddy` und `#homelab` sind per Direktaufruf und über die Skills-Links erreichbar (17–18 px Abstand).
- **Regression:** Die Testreihe aus Ü1 (Kopfzeile, Tab/Shift+Tab, Sprungziele) wurde erneut ausgeführt, 1390 Prüfungen, alle bestanden.
- **Nicht geprüft:** Firefox, Safari, Screenreader (folgt in Arbeitspaket 4).

### Konzepte für die Prüfung

- **Belegte Inhalte statt Platzhalter:** Öffentlich steht nur, was nachweisbar ist. Offenes wird intern im Changelog geführt.
- **Toten CSS-Code entfernen:** Regeln nur löschen, wenn kein Element sie mehr nutzt. Das ist hier per Suche nach den Klassennamen geprüft.

### Offen

Offene Inhalte zu PlantBuddy. Sie werden erst öffentlich, wenn sie vorliegen und freigegeben sind; sie ersetzen die offenen Punkte aus Arbeitspaket 2.1:

- **Persönlicher Beitrag:** welche Teile von Projektauftrag, Systemzielen oder Grobanforderungen ich im Team erarbeitet habe.
- **Anforderungsbeispiel mit Prüfkriterium:** eine dokumentierte Anforderung aus den Grobanforderungen mit dem zugrunde liegenden Bedarf und einem daraus abgeleiteten Prüfkriterium.
- **Veröffentlichbarer Beleg:** ein zur Veröffentlichung freigegebener Auszug aus den Projektunterlagen oder eine eigene Darstellung.

Weitere offene Punkte:

- ~~Bei 1440 px läuft die Kurzbeschreibung mit rund 112 Zeichen pro Zeile, und unter dem Text bleibt mehr Abstand als oben (Rand des letzten Absatzes). Das wird in Ü4/Ü5 (Layout) behoben.~~ Erledigt in Ü5 (65ch-Grenze, kein Aussenabstand am letzten Element).

## 2026-11-23 – Überarbeitung Ü1 – Mobile Kopfzeile und Sprungziele

### Korrigiert

- Die Kopfzeile scrollt unter 48rem (768 px) normal mit (`position: static`). Erst ab 48rem ist sie fixiert (`position: sticky`). Alle Navigationslinks bleiben auf jeder Breite sichtbar.
- Die Regeln `scroll-margin-top: 6rem` auf `section` und `.card` sind entfernt und durch `scroll-padding-top` auf `html` ersetzt, damit sich keine Abstände doppeln:
  - unter 48rem `1rem`, also nur etwas Luft über dem Ziel;
  - ab 48rem die Höhe der einzeiligen Kopfzeile (`--header-height: 3.25rem`) plus `1rem`.
- Es sind nur CSS-Regeln geändert. Texte, Projektkarten, Filter und JavaScript bleiben unverändert.

### Warum

- Bei 320 und 375 px war die fixierte Kopfzeile 122 px hoch, weil die Navigation auf zwei Zeilen umbricht. Beim Rückwärts-Tabben lagen die Links «Projekte ansehen» und «Zum Projekt PlantBuddy» samt Fokusrahmen teilweise darunter. Nach Sprüngen waren die oberen 25 px der Ziele verdeckt, weil der Sprungabstand von 96 px kleiner war als die Kopfzeile.
- Ab 576 px passt die Navigation hier einzeilig neben den Namen. Der Breakpoint liegt beim bestehenden Breakpoint 48rem, damit Reserve für breitere Systemschriften und eine grössere Standardschrift bleibt und kein neuer Breakpoint dazukommt.
- `scroll-padding-top` gilt für alle Sprungziele, auch für das Fokus-Scrollen per Tastatur, und funktioniert ohne JavaScript.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless). Insgesamt 1390 Prüfungen, alle bestanden:

- **Vorher gemessen:** Kopfzeile 122 px bei 320 und 375 px. Beim Rückwärts-Tabben war die Oberkante des Fokusrahmens bei «Zum Projekt PlantBuddy» 22 px und bei «Projekte ansehen» 16–17 px verdeckt. Sprungziele lagen 25 px unter der Kopfzeile. Bei 1440 px stand 46 px Lücke unter der 51 px hohen Kopfzeile.
- **Breitenscan 320–1920 px** in 4-px-Schritten:
  - kein horizontaler Überlauf, alle Navigationslinks innerhalb des Viewports;
  - unter 768 px ist die Kopfzeile statisch, ab 768 px fixiert, höchstens 52 px hoch, und der Sprungabstand ist grösser als die Kopfzeile.
- **Tastatur und Sprünge bei 320, 375, 767, 768 und 1440 px:**
  - Tab und Shift+Tab durch alle Links und Schaltflächen: Kein fokussiertes Element liegt unter der Kopfzeile. «Projekte ansehen» und «Zum Projekt PlantBuddy» sind samt Fokusrahmen vollständig sichtbar.
  - Der Sprunglink zum Hauptinhalt wird sichtbar fokussiert, und Enter setzt den Fokus auf `main`.
  - Navigation zu allen Abschnitten und die Skills-Links zu `#plantbuddy` und `#homelab`: Das Ziel liegt 16–18 px unter der Kopfzeile bzw. dem Fensterrand. Ausnahme sind die letzten Abschnitte, die wegen des Seitenendes tiefer stehen bleiben.
  - Filter «Praxis» bzw. «Studium» blendet die Zielkarte aus, danach Klick auf den Projektlink: Der Filter springt auf «Alle», die Karte ist sichtbar und liegt 16–18 px unter der Kopfzeile. Gleiches Ergebnis für `#homelab` über `location.hash` und für den Direktaufruf mit `#plantbuddy`.
- **Ohne JavaScript bei 320 und 1440 px:** Sprunglink, Navigation und Projektlinks springen mit demselben Abstand, kein Überlauf.
- **Sichtprüfung** der Screenshots bei 320 und 768 px nach dem Sprung zu `#plantbuddy`.
- **Nicht geprüft:** Firefox, Safari, Screenreader (folgt in Arbeitspaket 4).

### Konzepte für die Prüfung

- **`scroll-padding-top` und `scroll-margin-top`:** Das erste wirkt am Scroll-Container für alle Ziele, das zweite am einzelnen Ziel. Werden beide gesetzt, addieren sie sich.
- **`position: sticky` erst ab einem Breakpoint:** Auf schmalen Bildschirmen kostet eine fixierte Kopfzeile zu viel Platz.
- **WCAG 2.2, 2.4.11 «Focus Not Obscured (Minimum)»:** Fokussierte Elemente dürfen nicht von fixierten Inhalten verdeckt werden.
- **Breakpoints in `rem`:** Sie wachsen mit der eingestellten Standardschriftgrösse mit.

### Offen

- ~~Die README nennt unter «Technologien» noch `scroll-margin-top`. Das wird mit Überarbeitungspaket 5 (Dokumentation) angepasst.~~ Erledigt in Ü6.
- ~~Bei 375 px × 700 px schneidet der Fensterrand beim Tabben vorwärts den Fokusrahmen der Filter-Schaltflächen unten um 7 px ab, weil der Browser nur minimal scrollt. Die Schaltflächen bleiben sichtbar. Der Effekt bestand schon vorher und hängt nicht mit der Kopfzeile zusammen.~~ Erledigt in Ü5 (Fokusrahmen innen).

## 2026-11-20 – Arbeitspaket 3.2 – Projektfilter

### Geändert

- Label von PlantBuddy von «Teamkonzept · Fallbeispiel» zu «Studienprojekt · Teamkonzept» geändert; Homelab behält «Praxisprojekt».

### Neu

- Im Projektbereich drei Filter-Schaltflächen «Alle», «Studium» und «Praxis» ergänzt (native `<button type="button">` in einer `role="group"` mit sichtbarer Beschriftung «Projekte filtern»). Standardmässig ist «Alle» aktiv.
- `js/main.js`: Der Filter liest `dataset.category` der Karten und blendet sie mit dem `hidden`-Attribut ein oder aus. `aria-pressed` zeigt den aktiven Filter an; ein Statusbereich (`role="status"`) meldet z. B. «1 von 2 Projekten angezeigt». Der Fokus bleibt auf der betätigten Schaltfläche.
- Der Filterbereich steht im HTML mit `hidden` und wird erst nach erfolgreicher Initialisierung eingeblendet. Ohne JavaScript sind keine Filter zu sehen und alle Karten sichtbar.
- Sprungziele: Führt ein interner Link (z. B. «Zum Projekt PlantBuddy») zu einer ausgeblendeten Karte, setzt ein Klick-Handler den Filter vor dem Sprung auf «Alle» zurück. Für Fragmente, die über die Adresszeile gesetzt werden, übernimmt das ein `hashchange`-Handler.
- CSS: globale Regel `[hidden] { display: none !important; }`, damit `display`-Regeln das Attribut nicht übersteuern. Aktiver Zustand mit Füllung, Unterstreichung und Fettschrift, damit er nicht nur über Farbe erkennbar ist. Schaltflächen mindestens 2.75rem hoch.

### Warum

- Mit einem Filter finden Besucherinnen und Besucher Projekte nach Kategorie; das sichtbare Label passt jetzt zur Filterbezeichnung «Studium».
- Native Schaltflächen sind ohne Zusatzaufwand per Tab, Enter und Leertaste bedienbar.
- Funktionslose Bedienelemente ohne JavaScript werden vermieden (Progressive Enhancement).
- Sprunglinks dürfen nicht auf ausgeblendete Inhalte führen.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless), Filter-Testreihe bei 320, 768 und 1920 px (72 Prüfungen, alle bestanden):

- Standardansicht: Filter sichtbar, «Alle» mit `aria-pressed="true"`, beide Karten sichtbar, Status «2 von 2 Projekten angezeigt», Statusbereich mit `role="status"`, neues PlantBuddy-Label.
- Klick auf «Studium», «Praxis» und zurück zu «Alle»: richtige Karte(n) sichtbar, ausgeblendete Karte mit `hidden` und `display: none`, `aria-pressed` und Status korrekt, Fokus bleibt auf der Schaltfläche, kein horizontales Scrollen.
- Aktiver Zustand ohne Farbe erkennbar: nur die aktive Schaltfläche ist unterstrichen und fett.
- Tastatur: Tab zu «Alle» mit sichtbarem Fokusrahmen, Tab + Enter auf «Studium», Tab + Leertaste auf «Praxis», Shift+Tab + Leertaste zurück auf «Alle».
- Skills-Links bei ausblendendem Filter, per Maus und per Tastatur (Tab + Enter): «Praxis» + «Zum Projekt PlantBuddy» und «Studium» + «Zum Projekt Homelab» setzen den Filter auf «Alle»; die Zielkarte ist sichtbar unter der Kopfzeile, das Fragment ist gesetzt.
- Fragment `#homelab` über `location.hash` bei aktivem Filter «Studium»: Filter wird zurückgesetzt, Karte sichtbar.
- Direktaufruf mit `#plantbuddy` und `#homelab`: beide Karten sichtbar, Ziel unter der Kopfzeile.
- Keine Browserfehler.
- Ohne JavaScript: Filterbereich verborgen, keine sichtbaren Schaltflächen, beide Karten sichtbar, Direktaufruf beider Fragmente funktioniert.
- Bestehende Testreihe erneut ausgeführt (143 Prüfungen, alle bestanden); die Tab-Prüfung zählt jetzt Links und sichtbare Schaltflächen (14 Tab-Stopps mit sichtbarem Fokus).
- Sichtprüfung der Filterleiste bei 768 px mit Fokus auf «Alle».
- Kein manueller Screenreader-Test; ob die Statusmeldung tatsächlich angesagt wird, ist ungeprüft.

### Konzepte für die Prüfung

- **`dataset` und `hidden`:** Kategorie aus `data-category` lesen, Sichtbarkeit über das `hidden`-Attribut steuern.
- **`aria-pressed`:** kennzeichnet Umschalt-Schaltflächen und ihren Zustand für Hilfstechnologien.
- **Live-Region (`role="status"`):** meldet Änderungen unaufdringlich, ohne den Fokus zu verschieben.
- **Event Delegation:** ein Listener auf dem Filterbereich bzw. dem Dokument statt eines Listeners pro Element.
- **Reihenfolge von Ereignissen:** Der `click`-Handler läuft vor dem Standard-Sprung des Links; `hashchange` deckt andere Wege ab.
- **Progressive Enhancement:** Filter erst nach erfolgreicher Initialisierung einblenden.
- **CSS-Spezifität und `!important`:** `[hidden]` sicher gegen `display`-Regeln durchsetzen.

### Offen

- Manueller Screenreader-Test (Ansage von `aria-pressed` und Statusmeldung) steht aus.
- Prüfung in weiteren Browsern (Firefox, Safari) steht aus.
- ~~README «Struktur»/«Technologien» erwähnt den Filter noch nicht – separat nachführen.~~ Erledigt in Ü6.

## 2026-11-20 – Arbeitspaket 3.1 – Projektkategorien vorbereiten

### Neu

- Die beiden Projektkarten in `index.html` haben ein `data-category`-Attribut erhalten: PlantBuddy `data-category="studium"`, Homelab `data-category="praxis"`.
- Sichtbare Inhalte, Layout und CSS sind unverändert. Die Labels auf den Karten bleiben «Teamkonzept · Fallbeispiel» (PlantBuddy) und «Praxisprojekt» (Homelab).

### Warum

- `data-*`-Attribute speichern Zusatzinformationen direkt am HTML-Element, ohne die Darstellung oder die Semantik zu verändern.
- JavaScript kann den Wert über `element.dataset.category` lesen, CSS und `querySelectorAll` über den Attributselektor `[data-category="…"]`.
- Ein fester, maschinenlesbarer Wert ist für einen Filter zuverlässiger als der sichtbare Text, der sich ändern kann.
- Der JavaScript-Filter mit seinen Schaltflächen folgt in Arbeitspaket 3.2.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1920 px:

- Mit JavaScript: `document.getElementById('plantbuddy').dataset.category` ergibt `studium`, `…('homelab').dataset.category` ergibt `praxis`; `[data-category="studium"]` trifft nur PlantBuddy, `[data-category="praxis"]` nur Homelab.
- Mit und ohne JavaScript: beide Karten vorhanden, mit gesetztem Attribut und sichtbar (Breite und Höhe grösser als 0, nicht ausgeblendet).
- Bestehende Testreihe (143 Prüfungen, alle bestanden): u. a. führen die Skills-Links «Zum Projekt PlantBuddy» und «Zum Projekt Homelab» per Klick und per Tastatur, mit und ohne JavaScript, zu `#plantbuddy` bzw. `#homelab`; kein horizontales Scrollen; Überschriftenfolge ohne Sprünge.

### Konzepte für die Prüfung

- **`data-*`-Attribute und `dataset`:** `data-category` im HTML wird in JavaScript zu `element.dataset.category`.
- **Trennung von Inhalt und Logik:** Der Filter stützt sich auf Metadaten statt auf sichtbaren Text.
- **Progressive Enhancement:** Ohne JavaScript bleiben alle Karten sichtbar; der Filter in 3.2 ist eine Ergänzung.

### Offen

- ~~Filter und Schaltflächen folgen in Arbeitspaket 3.2.~~ Erledigt in Arbeitspaket 3.2.
- ~~Das sichtbare Label von PlantBuddy lautet «Teamkonzept · Fallbeispiel», nicht «Studienprojekt»; klären, ob es für den Filter angeglichen werden soll.~~ Erledigt in Arbeitspaket 3.2 (Label «Studienprojekt · Teamkonzept»).

## 2026-11-20 – Arbeitspaket 2.3 – Skills und Profil

### Geändert

- Skills präzisiert: Jeder Skill hat jetzt eine eigene Überschrift (`h3`) und eine kurze, konkrete Beschreibung.
  - **Kundenbetreuung und Softwareverkauf:** Erfahrung in der Kundenbetreuung und im Verkauf von Software, heute als Kundenbetreuer Business Software.
  - **Requirements Engineering:** im Team Grobanforderungen für ein App-Konzept erarbeitet; Link «Zum Projekt PlantBuddy» (`#plantbuddy`). Der persönliche Beitrag bleibt im Fallbeispiel offen.
  - **Virtualisierung und Netzwerksegmentierung:** eigene Dienste mit Proxmox betreiben und interne Dienste von öffentlich erreichbaren Gameservern trennen; Link «Zum Projekt Homelab» (`#homelab`). Bisher stand hier nur «Netzwerksegmentierung».
  - **Grundlagen in HTML, CSS und JavaScript:** mit diesem Portfolio als Beispiel (ohne Framework umgesetzt).
- Linktexte von «(siehe PlantBuddy)» / «(siehe Homelab)» zu «Zum Projekt PlantBuddy» / «Zum Projekt Homelab» geändert, damit sie auch ohne den umgebenden Text verständlich sind.
- CSS: Skills als Liste ohne Aufzählungszeichen, mobil untereinander und ab 48rem zweispaltig, jeweils als helle Kachel mit Akzentrand.
- «Über mich» und «Kontakt» geprüft und unverändert gelassen: «Über mich» enthält bereits die bestätigten Angaben (kaufmännischer Hintergrund, Erfahrung in Kundenbetreuung und Softwareverkauf, Kundenbetreuer Business Software bei der Informaticon AG). Der Kontaktbereich enthält nur Text und keinen funktionslosen Link.

### Warum

- Kurze, konkrete Skills mit Verweis auf ein Projekt sind glaubwürdiger als eine reine Stichwortliste.
- Es werden keine Erfahrungsjahre oder Kompetenzstufen genannt, weil dafür keine Belege vorliegen.
- Studienbezeichnung und Profil-Link sind im Projekt weiterhin nicht bestätigt und wurden deshalb nicht ergänzt.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1920 px, jeweils mit aktiviertem und deaktiviertem JavaScript (143 automatisierte Prüfungen, alle bestanden):

- Skills: 4 Einträge, bei 320 px untereinander, ab 768 px zweispaltig; Überschriften und Texte mindestens 16 px ohne Überlauf; keine Erfahrungsjahre, Stufen oder Prozentangaben im Text.
- Skills-Links per Maus (Klick) und per Tastatur (Tab bis zum Link, sichtbarer Fokusrahmen, Enter) mit und ohne JavaScript: «Zum Projekt PlantBuddy» führt zu `#plantbuddy`, «Zum Projekt Homelab» zu `#homelab`; der Kartentitel liegt jeweils sichtbar unter der fixierten Kopfzeile.
- Kontakt: kein Link im Abschnitt (kein funktionsloser Platzhalter).
- Überschriftenfolge h1 → h2 → h3 → h4 ohne Sprünge, genau ein `h1`; alle 11 Links per Tab erreichbar mit sichtbarem Fokus.
- Kein horizontales Scrollen; Prüfungen aus den Arbeitspaketen 1, 2.1 und 2.2 (PlantBuddy, Homelab, Navigation, Sprunglink, Laden von CSS/Modul, keine Browserfehler) weiterhin bestanden.
- Sichtprüfung des Skills-Bereichs bei 320 px (JS an), 768 px (JS an) und 1920 px (JS aus).
- Kein manueller Screenreader-Test.

### Konzepte für die Prüfung

- **Aussagekräftige Linktexte:** Ein Link soll auch ausserhalb des Satzes verständlich sein (z. B. in einer Linkliste eines Screenreaders).
- **Überschriften in Listeneinträgen:** `h3` pro Skill macht den Bereich per Überschriftennavigation zugänglich.
- **Belegte Aussagen:** Kompetenzen über konkrete Projekte belegen statt über Selbsteinschätzungen wie Stufen oder Jahre.
- **Interne Verlinkung mit Ankern:** Skills verweisen per Fragment-Link (`#id`) auf die passende Projektkarte; funktioniert ohne JavaScript.

### Offen

- **Beruflicher Profil-Link** (z. B. LinkedIn): nicht bestätigt – im Abschnitt Kontakt ergänzen, sobald er bestätigt ist.
- **Genaue Studienbezeichnung:** geht aus den Projektunterlagen nicht hervor – bei Bedarf in «Über mich» ergänzen.
- Manueller Screenreader-Test steht weiterhin aus.
- ~~Änderungen aus 2.1 bis 2.3 sind nur lokal committet und noch nicht veröffentlicht.~~ Erledigt: laut Git-Stand in `origin/main` enthalten (siehe Ü6).

## 2026-11-20 – Arbeitspaket 2.2 – Homelab-Fallbeispiel

### Geändert

- Homelab-Karte (`#homelab`) überarbeitet und für die öffentliche Seite auf einen kurzen Überblick vereinfacht: ein Absatz dazu, woran ich arbeite und welche Themen das Projekt abdeckt (Proxmox, Virtualisierung, Netzwerke, Datensicherung, Trennung von internen Diensten und öffentlich erreichbaren Gameservern).
- Vereinfachung: Eine erste Fassung (Commit 6a5cecd) enthielt die Unterabschnitte «Ausgangslage», «Architekturentscheidung», «Mein Beitrag» und «Ergebnis», eine vereinfachte Netzgrafik und zwei Platzhalter. Diese Teile wurden wieder entfernt, ebenso die nicht mehr verwendeten CSS-Regeln (Zonen-Grafik, `.case-step-wide`, Zonenfarben).
- Die Karte nutzt weiterhin `.card-case` und steht damit wie PlantBuddy über die volle Rasterbreite.
- Sprungziel `#homelab` und der Link aus dem Skills-Bereich bleiben unverändert.

### Warum

- Die öffentliche Portfolio-Seite soll einen kurzen Überblick über das Projekt geben. Technische Details zum eigenen Setup bleiben privat.
- Ein Überblick ohne Netzwerkaufbau braucht weder eine Architekturgrafik noch Platzhalter für Belege zur Netztrennung.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1920 px, jeweils mit aktiviertem und deaktiviertem JavaScript (113 automatisierte Prüfungen, alle bestanden):

- Homelab-Karte: genau ein Absatz in 16 px ohne Textüberlauf, kein Element ragt über den Seitenrand, keine Grafik, keine Platzhalter und keine Unterabschnitte mehr; Text enthält Proxmox, Datensicherung und die Trennung von internen Diensten und öffentlich erreichbaren Gameservern; Karte über die volle Rasterbreite.
- Kein horizontales Scrollen auf der ganzen Seite.
- Überschriftenfolge h1 → h2 → h3 → h4 ohne Sprünge (h4 nur noch bei PlantBuddy), genau ein `h1`.
- Skills-Link «(siehe Homelab)» springt zu `#homelab`, der Kartentitel liegt sichtbar unter der fixierten Kopfzeile; ebenso «(siehe PlantBuddy)».
- PlantBuddy unverändert: Element-Screenshots bei 320 px (JS an), 768 px (JS an) und 1920 px (JS aus) sind byte-identisch mit den Aufnahmen vor der Überarbeitung; Prüfungen aus 2.1 bestanden.
- Prüfungen aus Arbeitspaket 1 (Laden von CSS/Modul, keine Browserfehler, Navigation, Sprunglink zum Hauptinhalt, Tastaturfokus) bestanden.
- Zugänglichkeit nur automatisiert mit Playwright geprüft: Überschriftenebenen und -reihenfolge aus dem DOM, Tab-Reihenfolge aller Links mit sichtbarem Fokusrahmen (mindestens 2 px Outline), Funktion der Sprunglinks per Tastatur und Darstellung ohne JavaScript. Ein manueller Test mit einem Screenreader wurde nicht durchgeführt.
- Sichtprüfung der gekürzten Homelab-Karte bei 320 px (JS an), 768 px (JS an) und 1920 px (JS aus).

### Konzepte für die Prüfung

- **Zielgruppengerechte Inhalte:** Eine öffentliche Seite zeigt Themen und Kompetenzen, nicht die Konfiguration der eigenen Infrastruktur.
- **Datensparsamkeit:** Keine Angaben zu Netzwerkaufbau, Adressen, Hostnamen oder Diensten des eigenen Setups veröffentlichen.
- **Netzwerksegmentierung (als Thema):** Interne Dienste und öffentlich erreichbare Dienste werden voneinander getrennt.
- **Wartbares CSS:** Nach dem Entfernen von Inhalten auch die ungenutzten Regeln und Variablen entfernen.

### Offen

- Ein manueller Screenreader-Test der Seite steht noch aus.
- PlantBuddy-Platzhalter aus 2.1 bleiben offen.
- ~~Änderungen aus 2.1 und 2.2 sind nur lokal committet und noch nicht veröffentlicht.~~ Erledigt: laut Git-Stand in `origin/main` enthalten (siehe Ü6).

## 2026-11-20 – Arbeitspaket 2.1 – PlantBuddy-Fallbeispiel

### Neu

- Bestehende PlantBuddy-Karte (`#plantbuddy`) zu einem Fallbeispiel erweitert, gegliedert in «Ausgangslage», «Mein Beitrag», «Von der Ausgangslage zur Anforderung» und «Ergebnis und Beleg» (je `section` mit `h4` unter dem `h3` der Karte).
- Ausgangslage mit den belegten Angaben: Modul WPR1, Teamkonzept für eine App zur gemeinsamen Pflanzenpflege in WGs und Büros, Teamarbeit umfasste Projektauftrag, Systemziele und Grobanforderungen.
- Ergebnis als erarbeitetes App-Konzept beschrieben.
- Präzisierung nach Commit 423d11e: Die unbelegte Problembeschreibung («Wo sich mehrere Personen Pflanzen teilen, ist oft unklar, …») ist jetzt als Projektziel formuliert («PlantBuddy soll WGs und Büros dabei unterstützen, die Zuständigkeiten für die gemeinsame Pflanzenpflege zu organisieren.»). «Ergebnis der Teamarbeit ist ein erarbeitetes App-Konzept. Eine umgesetzte App gibt es nicht.» wurde zu «Im Modul WPR1 haben wir im Team ein App-Konzept erarbeitet.» zusammengefasst.
- Fehlende Inhalte als klar formulierte Platzhalter in normalem Text (`.placeholder`), ohne Links oder Bedienelemente.
- CSS: Fallbeispiel-Karte nutzt ab 48rem die volle Rasterbreite, Teilabschnitte zweispaltig; mobil alles untereinander. Stil für Platzhalter ergänzt.

### Warum

- Das Fallbeispiel soll zeigen, welches Problem PlantBuddy lösen sollte, welchen Beitrag ich geleistet habe und wie aus einem Bedarf eine überprüfbare Anforderung wird.
- Im Workspace liegen keine PlantBuddy-Unterlagen vor (weder Text- noch PDF-/Office-Dateien). Deshalb sind nur die gesicherten Angaben ausgeschrieben und alles Weitere als Platzhalter markiert, statt Inhalte zu erfinden.
- Die Karte bleibt das Sprungziel `#plantbuddy`, damit der Link aus dem Skills-Bereich weiterhin funktioniert.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768 und 1920 px, jeweils mit aktiviertem und deaktiviertem JavaScript (83 automatisierte Prüfungen, alle bestanden):

- Kein horizontales Scrollen; kein Element des Fallbeispiels ragt über den Seitenrand.
- Alle 3 Platzhalter sind vorhanden, mit 16 px Schriftgrösse und ohne Textüberlauf.
- Fallbeispiel-Abschnitte bei 320 px untereinander, ab 768 px zweispaltig; PlantBuddy-Karte ab 768 px über die volle Breite.
- Überschriftenfolge h1 → h2 → h3 → h4 ohne Sprünge, genau ein `h1`.
- Skills-Link «(siehe PlantBuddy)» springt zu `#plantbuddy`, der Kartentitel liegt sichtbar unter der fixierten Kopfzeile.
- Keine leeren Links; alle internen Sprungziele vorhanden.
- Bestehende Prüfungen aus Arbeitspaket 1 (Laden von CSS/Modul, keine Browserfehler, Navigation, Sprunglink zum Hauptinhalt, Tastaturfokus) weiterhin bestanden.
- Sichtprüfung der PlantBuddy-Karte bei 320 px (JS an), 768 px (JS an) und 1920 px (JS aus).

### Konzepte für die Prüfung

- **Requirements Engineering:** Abfolge Bedarf → Anforderung → Prüfkriterium; ein Prüfkriterium macht eine Anforderung überprüfbar.
- **Projektauftrag, Systemziele, Grobanforderungen:** Ergebnisse der frühen Projektphase, aus denen Anforderungen abgeleitet werden.
- **Semantisches HTML:** verschachtelte `section`-Elemente mit `aria-labelledby` innerhalb eines `article`; Überschriftenebenen folgen der Gliederung.
- **CSS Grid:** `grid-column: 1 / -1` lässt eine Karte das ganze Raster überspannen; verschachteltes Grid für die Teilabschnitte.
- **Ehrliche Dokumentation:** Fehlende Belege werden sichtbar als Platzhalter gekennzeichnet statt erfunden.

### Offen

- **Mein Beitrag:** persönlicher Beitrag im Team (z. B. welche Teile von Projektauftrag, Systemzielen oder Grobanforderungen) fehlt – Platzhalter «Mein konkreter Beitrag zum Projekt wird hier ergänzt.»
- **Anforderungsbeispiel:** eine dokumentierte Anforderung aus den Grobanforderungen (Wortlaut, ggf. ID aus den Unterlagen), der zugrunde liegende Bedarf und ein daraus abgeleitetes Prüfkriterium (als Vorschlag gekennzeichnet) fehlen – Platzhalter «Eine konkrete Anforderung mit zugehörigem Prüfkriterium wird hier ergänzt.»
- **Beleg:** ein zur Veröffentlichung freigegebener Auszug aus den Projektunterlagen oder eine eigene Darstellung fehlt – Platzhalter «Ein veröffentlichbarer Auszug aus den Projektunterlagen wird hier ergänzt.»
- Freigabe des Teams für die Veröffentlichung von Auszügen klären.
- ~~Die Änderungen sind nur lokal committet und noch nicht auf GitHub Pages veröffentlicht.~~ Erledigt: laut Git-Stand in `origin/main` enthalten (siehe Ü6).

## 2026-11-20 – Arbeitspaket 1 – Portfolio-Grundgerüst

### Neu

- `index.html` (de-CH) mit den Abschnitten Start, Projekte, Skills, Über mich, Hobbys und Kontakt sowie einer Abschnittsnavigation erstellt.
- Projektkarten für PlantBuddy (Teamkonzept) und das Homelab (Proxmox, getrennte Netze) angelegt; Skills «Requirements Engineering» und «Netzwerksegmentierung» verlinken auf die passenden Projekte.
- `css/styles.css`: mobile-first Layout mit CSS-Variablen, umbrechender Navigation, Projektkarten ab 48rem nebeneinander, sichtbarem Fokus-Stil und Sprunglink.
- `js/main.js`: kleines ES-Modul, das das Jahr im Footer aktualisiert.
- README um lokalen Startbefehl und GitHub-Pages-Schritte ergänzt.

### Warum

- Eine lauffähige, responsive Startseite ist die Basis für alle weiteren Arbeitspakete.
- Ohne Framework und Build-Schritt bleibt die Seite einfach nachvollziehbar und direkt über GitHub Pages veröffentlichbar.
- Relative Pfade stellen sicher, dass die Seite auch unter dem Repositorypfad von GitHub Pages lädt.

### Getestet

Lokal mit `http-server` und Playwright (Chromium, headless) bei 320, 768, 1024 und 1920 px, jeweils mit aktiviertem und deaktiviertem JavaScript (77 automatisierte Prüfungen, alle bestanden):

- Seite, Stylesheet und Modul werden mit HTTP 200 geladen; keine Konsolenfehler oder fehlgeschlagenen Requests.
- Kein horizontales Scrollen; Navigation läuft nicht über, sondern bricht um.
- Projektkarten bei 320 px untereinander, ab 768 px nebeneinander.
- Genau ein `h1`, Überschriftenfolge h1 → h2 → h3 ohne Sprünge.
- Alle internen Links haben ein Ziel; jeder Navigationslink springt zum Abschnitt, die Überschrift liegt nicht unter der fixierten Kopfzeile.
- Navigation und Inhalte funktionieren ohne JavaScript; mit JavaScript zeigt der Footer das aktuelle Jahr.
- Tastatur: erster Tab fokussiert den sichtbaren Sprunglink, Enter springt zu `#main`, nächster Tab landet auf «Projekte ansehen»; alle 11 Links sind per Tab erreichbar und haben einen sichtbaren Fokusrahmen.
- Dieselbe Testreihe unter einem Unterpfad (`/portfolio-page/`) wie bei GitHub Pages: alle Prüfungen bestanden.
- Sichtprüfung der Screenshots bei 320 und 1920 px sowie des Sprunglink-Fokus.

### Konzepte für die Prüfung

- **Semantisches HTML:** `header`, `nav`, `main`, `section`, `article`, `footer`; Abschnitte über `aria-labelledby` benannt.
- **Barrierefreiheit:** Sprunglink zum Hauptinhalt, `:focus-visible`-Stil, logische Überschriftenhierarchie, `lang="de-CH"`.
- **Mobile-first:** Grundstil für schmale Bildschirme, Erweiterung per `min-width`-Media-Query.
- **CSS-Variablen:** zentrale Designwerte (Farben, Abstände, Radius, Fokus) in `:root`.
- **Flexbox und Grid:** umbrechende Navigation mit `flex-wrap`, Projektkarten mit CSS Grid.
- **Progressive Enhancement:** Inhalte und Ankernavigation funktionieren ohne JavaScript; das Modul ergänzt nur das Footer-Jahr.
- **ES-Module:** `<script type="module">` wird automatisch verzögert ausgeführt.
- **Relative Pfade:** nötig für GitHub Pages unter einem Repositorypfad.

### Offen

- Beruflicher Profil-Link (z. B. LinkedIn) fehlt im Projekt – im Abschnitt Kontakt ergänzen, sobald bestätigt.
- Genaue Studienbezeichnung geht aus den Projektunterlagen nicht hervor – bei Bedarf in «Über mich» ergänzen.
- Persönliche Beiträge und veröffentlichbare Belege zu PlantBuddy und Homelab ergänzen.
- Prüfung in weiteren Browsern (Firefox, Safari) und mit einem Screenreader steht noch aus.
- Spätere Arbeitspakete: Projektfilter, API-Anbindung, ausführliche Projektbelege.
