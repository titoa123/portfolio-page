// Übersetzt die Seite: Das HTML enthält den deutschen Originaltext. Für Englisch wird jeder Text
// (und jedes alt, aria-label, title und meta content) mit dem deutschen Wortlaut als Schlüssel in
// der Sprachdatei data/i18n/en.json nachgeschlagen und ersetzt. Fehlt ein Eintrag, bleibt der
// deutsche Text stehen. So kann beim Hinzufügen eines Textes nichts kaputtgehen.
//
// Absätze mit eingebetteten Links tragen im HTML das Attribut data-i18n-html: Dort gilt der ganze
// Inhalt des Elements (inklusive der Links) als ein Text, damit die Satzstellung frei bleibt.
// Bereiche mit data-i18n-skip (vom Skript erzeugte Texte) werden nicht angefasst.

const attributeNames = ['alt', 'aria-label', 'title'];
// Meta-Angaben, die mitübersetzt werden. og:locale setzt applyLanguage direkt.
const translatedMeta = ['meta[name="description"]', 'meta[property="og:title"]', 'meta[property="og:description"]'];
const skippedTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG']);

export const normalise = (text) => text.replace(/\s+/g, ' ').trim();

// Der ursprüngliche (deutsche) Wert je Knoten und Feld, damit man jederzeit zurückwechseln kann.
const originals = new WeakMap();

function original(node, slot, current) {
  let record = originals.get(node);
  if (!record) {
    record = {};
    originals.set(node, record);
  }
  record[slot] ??= current;
  return record[slot];
}

// Alle übersetzbaren Stellen der Seite: { node, slot, value } mit slot = 'text' | 'html' | Attributname.
function collect(root) {
  const items = [];

  const visit = (element) => {
    if (skippedTags.has(element.tagName.toUpperCase()) || element.hasAttribute('data-i18n-skip')) {
      return;
    }

    for (const name of attributeNames) {
      if (element.hasAttribute(name)) {
        items.push({ node: element, slot: name, value: original(element, name, element.getAttribute(name)) });
      }
    }

    if (element.matches(translatedMeta.join(','))) {
      items.push({ node: element, slot: 'content', value: original(element, 'content', element.getAttribute('content')) });
    }

    if (element.hasAttribute('data-i18n-html')) {
      items.push({ node: element, slot: 'html', value: original(element, 'html', element.innerHTML) });
      return;
    }

    for (const child of element.childNodes) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        visit(child);
      } else if (child.nodeType === Node.TEXT_NODE && child.data.trim()) {
        items.push({ node: child, slot: 'text', value: original(child, 'text', child.data) });
      }
    }
  };

  visit(root);
  return items;
}

function write({ node, slot }, value) {
  if (slot === 'text') {
    // Einrückung und Zeilenumbrüche des HTML bleiben erhalten.
    const [, before, , after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(originals.get(node).text);
    node.data = before + value + after;
  } else if (slot === 'html') {
    node.innerHTML = value;
  } else {
    node.setAttribute(slot, value);
  }
}

// Setzt alle Texte der Seite auf die Sprache des Wörterbuchs. Ohne Wörterbuch (null) wird der
// deutsche Originaltext wiederhergestellt. Gibt die Schlüssel ohne Übersetzung zurück.
export function translatePage(dictionary, root = document.documentElement) {
  const missing = [];

  for (const item of collect(root)) {
    const key = normalise(item.value);
    const translation = dictionary?.[key];

    if (translation !== undefined) {
      write(item, translation);
    } else {
      write(item, item.slot === 'text' ? item.value.trim() : item.value);
      if (dictionary) {
        missing.push(key);
      }
    }
  }
  return [...new Set(missing)];
}

// Für die Prüfung: alle Schlüssel (deutsche Originaltexte) der Seite in Dokumentreihenfolge.
export function pageKeys(root = document.documentElement) {
  return collect(root).map(({ node, slot, value }) => ({ key: normalise(value), slot, tag: (node.parentElement ?? node).tagName }));
}
