// Sprache der Seite. Das HTML enthält überall den deutschen Text. Für Englisch lädt dieses Modul
// die Sprachdatei data/i18n/en.json (deutscher Originaltext → englischer Text) und setzt die
// Übersetzungen mit js/translate.js ein.
//
// Welche Sprache gilt, entscheidet in dieser Reihenfolge:
//   1. ?lang=en bzw. ?lang=de in der Adresse (so bleibt die Sprache beim Teilen eines Links erhalten),
//   2. die zuletzt gewählte Sprache (im localStorage dieses Browsers gemerkt),
//   3. Deutsch.
import { translatePage } from './translate.js';

const storageKey = 'portfolio-lang';
const languages = {
  de: { html: 'de-CH', og: 'de_CH', locale: 'de-CH' },
  en: { html: 'en-GB', og: 'en_GB', locale: 'en-GB' },
};

let dictionary = null;
let dictionaryPromise = null;
const listeners = [];

export let lang = 'de';

// Gewählte Sprache lesen und schreiben. Ist der Speicher blockiert, gilt sie nur für diesen Besuch.
function storedLanguage() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function storeLanguage(code) {
  try {
    localStorage.setItem(storageKey, code);
  } catch {
    // ohne Speicher gilt die Wahl nur für diesen Besuch
  }
}

function detectLanguage() {
  const fromAddress = new URLSearchParams(location.search).get('lang');
  const chosen = [fromAddress, storedLanguage()].find((code) => code in languages);
  return chosen ?? 'de';
}

// Text für ein vom Skript erzeugtes Element: nachschlagen, sonst der deutsche Text.
export const tr = (germanText) => (lang === 'en' && dictionary?.[germanText]) || germanText;

export const locale = () => languages[lang].locale;

// Wird nach jedem Sprachwechsel aufgerufen, damit Module ihre selbst erzeugten Texte erneuern können.
export const onLanguageChange = (callback) => listeners.push(callback);

function loadDictionary() {
  dictionaryPromise ??= fetch(new URL('../data/i18n/en.json', import.meta.url))
    .then((response) => {
      if (!response.ok) {
        throw new Error('en.json: HTTP ' + response.status);
      }
      return response.json();
    });
  return dictionaryPromise;
}

// Interne Links bekommen ?lang=en, damit die Sprache beim Navigieren und beim Kopieren der Adresse bleibt.
function updateLinks() {
  document.querySelectorAll('a[href]').forEach((link) => {
    if (link.closest('[data-lang-switch]')) {
      return;
    }

    const original = link.dataset.hrefOriginal ?? link.getAttribute('href');
    const internal = !/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(original);

    if (!internal) {
      return;
    }

    link.dataset.hrefOriginal = original;
    const [path, hash = ''] = original.split('#');
    const withLanguage = lang === 'en' && !path.includes('?')
      ? path + '?lang=en'
      : path;
    link.setAttribute('href', withLanguage + (hash ? '#' + hash : ''));
  });
}

// Die Sprache steht in der Adresse, ohne die Seite neu zu laden und ohne neuen Eintrag im Verlauf.
function updateAddress() {
  const url = new URL(location.href);

  if (lang === 'en') {
    url.searchParams.set('lang', 'en');
  } else {
    url.searchParams.delete('lang');
  }
  history.replaceState(history.state, '', url);
}

function applyLanguage() {
  const root = document.documentElement;
  const missing = translatePage(lang === 'en' ? dictionary : null);

  root.lang = languages[lang].html;
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', languages[lang].og);
  document.querySelector('meta[property="og:locale:alternate"]')
    ?.setAttribute('content', languages[lang === 'en' ? 'de' : 'en'].og);
  updateLinks();
  listeners.forEach((callback) => callback(lang));

  // Hilfe beim Pflegen: ?i18n=check listet Texte, für die noch keine Übersetzung in der Sprachdatei steht.
  if (new URLSearchParams(location.search).has('i18n') && missing.length) {
    console.info('Ohne englische Übersetzung (' + missing.length + '):', missing);
  }
}

// Stellt die Sprache um. Gibt die tatsächlich gesetzte Sprache zurück: Lässt sich die Sprachdatei
// nicht laden, bleibt die Seite deutsch.
export async function setLanguage(code, { remember = true } = {}) {
  if (code === 'en') {
    try {
      dictionary = await loadDictionary();
    } catch {
      dictionaryPromise = null;
      code = 'de';
    }
  }

  lang = code;
  applyLanguage();
  updateAddress();
  if (remember) {
    storeLanguage(lang);
  }
  return lang;
}

export async function initLanguage() {
  const wanted = detectLanguage();

  try {
    if (wanted === 'en') {
      await setLanguage('en', { remember: new URLSearchParams(location.search).has('lang') });
    } else {
      lang = 'de';
      if (new URLSearchParams(location.search).has('lang')) {
        storeLanguage('de');
      }
      updateLinks();
    }
  } finally {
    document.documentElement.classList.remove('i18n-pending');
  }
}
