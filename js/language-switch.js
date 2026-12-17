// Sprachwähler im Kopfbereich. Ohne JavaScript sind es zwei einfache Links (DE | EN).
// Mit JavaScript wird daraus ein kleines Auswahlmenü. Die Einträge bleiben echte Links auf die
// andere Sprachfassung, deshalb funktionieren Zurück-Taste, Teilen und Mittelklick wie gewohnt.
import { el } from './dom.js';
import { lang } from './i18n.js';

const labels = {
  de: { button: 'Sprache wählen' },
  en: { button: 'Select language' },
};

export function initLanguageSwitch() {
  const container = document.querySelector('[data-lang-switch]');
  const list = container?.querySelector('.lang-list');

  if (!list) {
    return;
  }

  const links = [...list.querySelectorAll('a')];
  const current = links.find((link) => link.hasAttribute('aria-current'));
  const baseHrefs = new Map(links.map((link) => [link, link.getAttribute('href')]));

  // Beim Sprachwechsel bleibt der aktuelle Abschnitt (#plantbuddy usw.) erhalten.
  const keepHash = () => {
    links.forEach((link) => link.setAttribute('href', baseHrefs.get(link) + location.hash));
  };

  const listId = 'lang-list';
  const button = el('button', {
    class: 'lang-button',
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': listId,
  },
  current.textContent.split(' ')[0],
  el('span', { class: 'visually-hidden' }, ' – ' + labels[lang].button),
  el('span', { class: 'lang-caret', 'aria-hidden': 'true' }));

  list.id = listId;
  list.removeAttribute('aria-label');
  container.classList.add('is-enhanced');
  container.prepend(button);

  const setOpen = (open, focusButton = false) => {
    container.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    if (!open && focusButton) {
      button.focus();
    }
  };

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) {
      links[0].focus();
    }
  });

  container.addEventListener('keydown', (event) => {
    const index = links.indexOf(document.activeElement);

    if (event.key === 'Escape') {
      setOpen(false, true);
    } else if (event.key === 'ArrowDown' && button.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      links[(index + 1) % links.length].focus();
    } else if (event.key === 'ArrowUp' && button.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      links[(index - 1 + links.length) % links.length].focus();
    } else if (event.key === 'ArrowDown' && document.activeElement === button) {
      event.preventDefault();
      setOpen(true);
      links[0].focus();
    }
  });

  // Fokus verlässt das Menü oder Klick daneben: schliessen
  container.addEventListener('focusout', (event) => {
    if (!container.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });
  document.addEventListener('click', (event) => {
    if (!container.contains(event.target)) {
      setOpen(false);
    }
  });

  window.addEventListener('hashchange', keepHash);
  keepHash();
}
