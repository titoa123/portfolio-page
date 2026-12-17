// GitHub-Anbindung auf der Projektseite: zeigt für die im HTML aufgeführten öffentlichen Repositories
// die Aufteilung der Programmiersprachen und den Zeitpunkt der letzten Änderung.
// Datenschutz: Die Abfrage geht erst los, wenn der Abschnitt sichtbar wird, an die öffentliche
// GitHub-Schnittstelle, ohne Zugangsdaten, ohne Cookies und ohne Referrer. Das Ergebnis wird eine Stunde
// in der Sitzung zwischengespeichert, damit nicht bei jedem Seitenaufruf neu abgefragt wird.
// Antwortet GitHub nicht (Fehler, Ratenlimit, offline), bleibt die statische Anzeige im HTML stehen.
import { el } from './dom.js';

const apiBase = 'https://api.github.com/repos/';
const cacheMinutes = 60;

async function fetchJson(url) {
  const response = await fetch(url, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    headers: { Accept: 'application/vnd.github+json' },
  });

  if (!response.ok) {
    throw new Error('GitHub: HTTP ' + response.status);
  }
  return response.json();
}

async function loadRepository(fullName) {
  const cacheKey = 'github:' + fullName;

  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey));

    if (cached && Date.now() - cached.time < cacheMinutes * 60 * 1000) {
      return cached.data;
    }
  } catch {
    // Kein Zugriff auf den Speicher oder ungültiger Eintrag: neu laden.
  }

  const [repository, languages] = await Promise.all([
    fetchJson(apiBase + fullName),
    fetchJson(apiBase + fullName + '/languages'),
  ]);
  const data = { pushedAt: repository.pushed_at, languages };

  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), data }));
  } catch {
    // Zwischenspeichern ist optional.
  }
  return data;
}

// Bytes pro Sprache in Anteile umrechnen, sortiert vom grössten zum kleinsten Anteil.
function languageShares(languages) {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);

  return Object.entries(languages)
    .map(([name, bytes]) => ({ name, share: (bytes / total) * 100 }))
    .sort((a, b) => b.share - a.share);
}

const percentFormat = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat('de-CH', { dateStyle: 'long' });

function renderLanguages(languages) {
  const shares = languageShares(languages);
  const bar = el('div', { class: 'language-bar', 'aria-hidden': 'true' });

  shares.forEach(({ share }, index) => {
    const segment = el('span', { class: 'language-segment language-' + Math.min(index, 3) });
    segment.style.setProperty('--share', share.toFixed(2));
    bar.append(segment);
  });

  const list = el('ul', { class: 'language-list' }, ...shares.map(({ name, share }, index) =>
    el('li', {},
      el('span', { class: 'language-key language-' + Math.min(index, 3), 'aria-hidden': 'true' }),
      `${name} ${percentFormat.format(share)} %`)));

  return [bar, list];
}

async function showRepository(item) {
  const target = item.querySelector('[data-languages]');
  const data = await loadRepository(item.dataset.repo);

  target.replaceChildren(...renderLanguages(data.languages),
    el('p', { class: 'repo-meta' }, 'Letzte Änderung: ' + dateFormat.format(new Date(data.pushedAt)) + '. Anteile nach Codemenge, laut GitHub.'));
}

export function initGithub() {
  const section = document.querySelector('[data-github]');

  if (!section) {
    return;
  }

  const status = section.querySelector('[data-github-status]');
  let started = false;

  const load = async () => {
    if (started) {
      return;
    }
    started = true;

    try {
      await Promise.all([...section.querySelectorAll('[data-repo]')].map(showRepository));
    } catch {
      status.textContent = 'Die Aufteilung der Sprachen kann gerade nicht von GitHub geladen werden. Angezeigt wird der Stand der Seite.';
    }
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        load();
      }
    }, { rootMargin: '200px' });

    observer.observe(section);
  } else {
    load();
  }
}
