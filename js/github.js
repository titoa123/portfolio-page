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
import { lang, locale, onLanguageChange, tr } from './i18n.js';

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

// Zahlen- und Datumsformat richten sich nach der gewählten Sprache und werden bei jedem Aufbau neu erzeugt.
// Datum und Uhrzeit immer in Schweizer Zeit, damit alle Besuchenden dieselbe Angabe sehen
// (die Seite richtet sich an ein Schweizer Publikum). Beide Teile einzeln formatiert,
// weil dateStyle + timeStyle je nach Sprache «um» oder «at» als Bindewort einfügen.
function formatDateTime(isoString) {
  const date = new Date(isoString);
  const dateText = new Intl.DateTimeFormat(locale(), { dateStyle: 'long', timeZone: 'Europe/Zurich' }).format(date);
  const timeText = new Intl.DateTimeFormat(locale(), { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Zurich' }).format(date);
  return `${dateText}, ${timeText}`;
}

function renderLanguages(languages) {
  const shares = languageShares(languages);
  const percentFormat = new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 });
  const percentSign = lang === 'en' ? '%' : ' %';
  const bar = el('div', { class: 'language-bar', 'aria-hidden': 'true' });

  shares.forEach(({ share }, index) => {
    const segment = el('span', { class: 'language-segment language-' + Math.min(index, 3) });
    segment.style.setProperty('--share', share.toFixed(2));
    bar.append(segment);
  });

  const list = el('ul', { class: 'language-list' }, ...shares.map(({ name, share }, index) =>
    el('li', {},
      el('span', { class: 'language-key language-' + Math.min(index, 3), 'aria-hidden': 'true' }),
      `${name} ${percentFormat.format(share)}${percentSign}`)));

  return [bar, list];
}

// Die erzeugten Texte tragen data-i18n-skip: Sie werden bei einem Sprachwechsel neu aufgebaut
// (siehe unten) und nicht von js/translate.js angefasst.
function showRepository(item, data) {
  const target = item.querySelector('[data-languages]');
  const meta = el('p', { class: 'repo-meta' },
    `${tr('Letzte Änderung')}: ${formatDateTime(data.pushedAt)}. ${tr('Anteile nach Codemenge, laut GitHub.')}`);

  target.replaceChildren(...renderLanguages(data.languages), meta);
  target.querySelectorAll(':scope > *').forEach((node) => node.setAttribute('data-i18n-skip', ''));
}

export function initGithub() {
  const section = document.querySelector('[data-github]');

  if (!section) {
    return;
  }

  const status = section.querySelector('[data-github-status]');
  const loaded = new Map();
  let failed = false;
  let lastLoad = 0;
  let loading = false;

  // Erzeugte Texte in der gewählten Sprache anzeigen (beim Laden und beim Sprachwechsel).
  const render = () => {
    loaded.forEach((data, item) => showRepository(item, data));
    status.textContent = failed ? tr('Die Aufteilung der Sprachen kann gerade nicht von GitHub geladen werden. Angezeigt wird der letzte bekannte Stand.') : '';
  };

  const load = async () => {
    if (loading) {
      return;
    }
    loading = true;

    try {
      await Promise.all([...section.querySelectorAll('[data-repo]')].map(async (item) => {
        loaded.set(item, await loadRepository(item.dataset.repo));
      }));
      failed = false;
    } catch {
      failed = true;
    } finally {
      render();
      lastLoad = Date.now();
      loading = false;
    }
  };

  onLanguageChange(render);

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
