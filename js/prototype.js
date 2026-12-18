// Eingebetteter Figma-Prototyp auf der Projektseite (ParkPrime): Das HTML enthält den iframe samt
// Beschriftung und funktioniert so auch ohne JavaScript. Dieses Modul ergänzt eine Ladeanzeige.
import { el } from './dom.js';

export function initPrototype() {
  const screen = document.querySelector('.prototype-screen');
  const iframe = screen?.querySelector('iframe');

  if (!iframe) {
    return;
  }

  // Bis der Prototyp wirklich bereit ist, bleibt der (sonst weisse) iframe unsichtbar und ein Hinweis steht dahinter.
  // Das load-Ereignis allein genügt nicht: Es feuert, sobald Figmas Seitengerüst da ist, der Prototyp rendert erst danach.
  // Bereit ist er, wenn Figma die Nachricht INITIAL_LOAD oder PRESENTED_NODE_CHANGED sendet (Figma Embed API).
  // Rückfall: Kommt keine Nachricht, wird er 6 Sekunden nach dem load-Ereignis gezeigt, spätestens nach 20 Sekunden.
  // Der Hinweis bleibt in jedem Fall mindestens 2 Sekunden sichtbar.
  // Der Hinweistext steht auf Deutsch im Skript; die Übersetzung übernimmt js/translate.js wie bei jedem Text.
  const note = el('p', { class: 'prototype-loading', role: 'status' }, 'Prototyp wird geladen …');
  screen.classList.add('is-loading');
  screen.append(note);

  const minimumShown = Date.now() + 2000;
  let finished = false;
  const showPrototype = () => {
    if (finished) return;
    finished = true;
    window.removeEventListener('message', onFigmaMessage);
    screen.classList.remove('is-loading');
    note.remove();
  };
  const showAfterMinimum = () => setTimeout(showPrototype, Math.max(0, minimumShown - Date.now()));
  function onFigmaMessage(event) {
    const fromFigma = event.source === iframe.contentWindow && /^https:\/\/([a-z0-9-]+\.)?figma\.com$/.test(event.origin);
    const type = event.data && event.data.type;
    if (fromFigma && (type === 'INITIAL_LOAD' || type === 'PRESENTED_NODE_CHANGED')) {
      showAfterMinimum();
    }
  }
  window.addEventListener('message', onFigmaMessage);
  iframe.addEventListener('load', () => setTimeout(showAfterMinimum, 6000), { once: true });
  setTimeout(showPrototype, 20000);
}
