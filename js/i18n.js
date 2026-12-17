// Sprache der Seite und die Texte, die das JavaScript selbst erzeugt.
// Die Sprache stammt aus dem lang-Attribut der Seite: Deutsche Seiten liegen im Hauptordner,
// englische Seiten im Ordner en/. Alles Übrige (Seitentexte) steht direkt im HTML bzw. in den JSON-Dateien.
export const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'de';

// Pfad von der aktuellen Seite zum Hauptordner (englische Seiten liegen eine Ebene tiefer)
export const rootPath = lang === 'en' ? '../' : '';

const texts = {
  de: {
    dataFile: 'projects.json',
    projectsPage: 'projekte.html',
    technologies: 'Technologien',
    projectDetails: 'Projektdetails',
    prototypeLoading: 'Prototyp wird geladen …',
    locale: 'de-CH',
    percent: ' %',
    lastChange: 'Letzte Änderung: ',
    shareNote: '. Anteile nach Codemenge, laut GitHub.',
    githubError: 'Die Aufteilung der Sprachen kann gerade nicht von GitHub geladen werden. Angezeigt wird der letzte bekannte Stand.',
  },
  en: {
    dataFile: 'projects.en.json',
    projectsPage: 'projects.html',
    technologies: 'Technologies',
    projectDetails: 'Project details',
    prototypeLoading: 'Loading prototype …',
    locale: 'en-GB',
    percent: '%',
    lastChange: 'Last change: ',
    shareNote: '. Shares by amount of code, according to GitHub.',
    githubError: 'The language breakdown cannot be loaded from GitHub at the moment. The last known status is shown.',
  },
};

export const t = texts[lang];
