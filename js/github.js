// GitHub-Anbindung auf der Projektseite: zeigt für die im HTML aufgeführten öffentlichen Repositories
// die Aufteilung der Programmiersprachen und den Zeitpunkt der letzten Änderung.
// Aktualität: Bei jedem Abruf wird der aktuelle Stand bei GitHub erfragt. Der Browser fragt dabei mit
// seinem gespeicherten Stand nach («no-cache» mit ETag), unveränderte Daten kommen als kurze Antwort
// 304 zurück und zählen nicht zum Abruflimit. Die Anzeige wird erneuert, wenn man zum Tab zurückkehrt
// und der letzte Abruf über eine Minute her ist. Es gibt keine ständige Abfrage im Hintergrund.
// Datenschutz: Die Abfrage geht erst los, wenn der Abschnitt sichtbar wird, an die öffentliche
// GitHub-Schnittstelle, ohne Zugangsdaten, ohne Cookies und ohne Referrer.
// Antwortet GitHub nicht (Fehler, Ratenlimit, offline), bleibt die bisherige Anzeige stehen.
import { el } from './dom.js';
import { t } from './i18n.js';

const apiBase = 'https://api.github.com/repos/';
const refreshAfterSeconds = 60;

async function fetchJson(url) {
  const response = await fetch(url, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    cache: 'no-cache',
    headers: { Accept: 'application/vnd.github+json' },
  });

  if (!response.ok) {
    throw new Error('GitHub: HTTP ' + response.status);
  }
  return response.json();
}

async function loadRepository(fullName) {
  const [repository, languages] = await Promise.all([
    fetchJson(apiBase + fullName),
    fetchJson(apiBase + fullName + '/languages'),
  ]);

  return { pushedAt: repository.pushed_at, languages };
}

// Bytes pro Sprache in Anteile umrechnen, sortiert vom grössten zum kleinsten Anteil.
function languageShares(languages) {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);

  return Object.entries(languages)
    .map(([name, bytes]) => ({ name, share: (bytes / total) * 100 }))
    .sort((a, b) => b.share - a.share);
}

const percentFormat = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 });
// Datum und Uhrzeit immer in Schweizer Zeit, damit alle Besuchenden dieselbe Angabe sehen
// (die Seite richtet sich an ein Schweizer Publikum). Beide Teile einzeln formatiert,
// weil dateStyle + timeStyle je nach Sprache «um» oder «at» als Bindewort einfügen.
const dateFormat = new Intl.DateTimeFormat(t.locale, { dateStyle: 'long', timeZone: 'Europe/Zurich' });
const timeFormat = new Intl.DateTimeFormat(t.locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Zurich' });

function formatDateTime(isoString) {
  const date = new Date(isoString);
  return `${dateFormat.format(date)}, ${timeFormat.format(date)}`;
}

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
      `${name} ${percentFormat.format(share)}${t.percent}`)));

  return [bar, list];
}

async function showRepository(item) {
  const target = item.querySelector('[data-languages]');
  const data = await loadRepository(item.dataset.repo);

  target.replaceChildren(...renderLanguages(data.languages),
    el('p', { class: 'repo-meta' }, t.lastChange + formatDateTime(data.pushedAt) + t.shareNote));
}

export function initGithub() {
  const section = document.querySelector('[data-github]');

  if (!section) {
    return;
  }

  const status = section.querySelector('[data-github-status]');
  let lastLoad = 0;
  let loading = false;

  const load = async () => {
    if (loading) {
      return;
    }
    loading = true;

    try {
      await Promise.all([...section.querySelectorAll('[data-repo]')].map(showRepository));
      status.textContent = '';
    } catch {
      status.textContent = t.githubError;
    } finally {
      lastLoad = Date.now();
      loading = false;
    }
  };

  const refreshIfDue = () => {
    if (lastLoad && !document.hidden && Date.now() - lastLoad > refreshAfterSeconds * 1000) {
      load();
    }
  };

  const start = () => {
    load();
    document.addEventListener('visibilitychange', refreshIfDue);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    }, { rootMargin: '200px' });

    observer.observe(section);
  } else {
    start();
  }
}
