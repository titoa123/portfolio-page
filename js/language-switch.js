// Sprachwähler im Kopfbereich: ein kleines Auswahlmenü (DE | EN) neben der Navigation.
// Es wird erst mit JavaScript aufgebaut, weil die Umschaltung selbst JavaScript braucht.
// Die Einträge sind echte Links mit ?lang=… und dem aktuellen Abschnitt (#…), deshalb funktionieren
// Mittelklick, «Link kopieren» und Teilen. Ein normaler Klick wechselt die Sprache direkt auf der Seite.
import { el } from './dom.js';
import { lang, setLanguage, onLanguageChange, tr } from './i18n.js';

const options = [
  { code: 'de', label: 'DE', name: 'Deutsch', htmlLang: 'de', hreflang: 'de-CH' },
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en', hreflang: 'en' },
];

export function initLanguageSwitch() {
  const container = document.querySelector('[data-lang-switch]');

  if (!container) {
    return;
  }

  const listId = 'lang-list';
  const links = options.map((option) => el('a', { lang: option.htmlLang, hreflang: option.hreflang },
    option.label, el('span', { class: 'visually-hidden' }, ' – ' + option.name)));
  const list = el('ul', { class: 'lang-list', id: listId },
    ...links.map((link) => el('li', {}, link)));
  const buttonLabel = el('span', {});
  const hiddenLabel = el('span', { class: 'visually-hidden' });
  const button = el('button', {
    class: 'lang-button',
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': listId,
  }, buttonLabel, hiddenLabel, el('span', { class: 'lang-caret', 'aria-hidden': 'true' }));

  container.classList.add('is-enhanced');
  container.replaceChildren(button, list);

  // Beschriftung, aktuelle Sprache und Adressen (mit Abschnitt) nachführen.
  const refresh = () => {
    buttonLabel.textContent = lang.toUpperCase();
    hiddenLabel.textContent = ' – ' + tr('Sprache wählen');
    list.setAttribute('aria-label', tr('Sprache wählen'));

    links.forEach((link, index) => {
      const { code } = options[index];
      const url = new URL(location.href);
      url.searchParams.set('lang', code);
      link.setAttribute('href', url.pathname + url.search + url.hash);
      if (code === lang) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const setOpen = (open, focusButton = false) => {
    container.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    if (!open && focusButton) {
      button.focus();
    }
  };

  links.forEach((link, index) => {
    link.addEventListener('click', async (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      await setLanguage(options[index].code);
      setOpen(false, true);
    });
  });

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) {
      links[0].focus();
    }
  });

  container.addEventListener('keydown', (event) => {
    const index = links.indexOf(document.activeElement);
    const isOpen = button.getAttribute('aria-expanded') === 'true';

    if (event.key === 'Escape') {
      setOpen(false, true);
    } else if (event.key === 'ArrowDown' && isOpen) {
      event.preventDefault();
      links[(index + 1) % links.length].focus();
    } else if (event.key === 'ArrowUp' && isOpen) {
      event.preventDefault();
      links[(index - 1 + links.length) % links.length].focus();
    } else if (event.key === 'ArrowDown' && document.activeElement === button) {
      event.preventDefault();
      setOpen(true);
      links[0].focus();
    }
  });

  // Tastatur: Wandert der Fokus per Tab aus dem Menü, wird es geschlossen. Nur wenn der Fokus wirklich auf ein
  // anderes Element wechselt (relatedTarget). Auf iOS-Safari fokussiert ein Tipp auf einen Link nichts, relatedTarget
  // ist dann leer; würde das Menü hier schliessen, verschwände der Eintrag, bevor der Tipp als Klick ankommt.
  container.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !container.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });
  // Tipp oder Klick ausserhalb schliesst das Menü. pointerdown statt click, weil iOS-Safari auf nicht anklickbaren
  // Flächen kein click an document meldet.
  document.addEventListener('pointerdown', (event) => {
    if (!container.contains(event.target)) {
      setOpen(false);
    }
  });

  onLanguageChange(refresh);
  window.addEventListener('hashchange', refresh);
  refresh();
}
