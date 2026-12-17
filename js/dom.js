// Kleiner Helfer zum Erzeugen von DOM-Elementen. Texte werden immer als Text eingefügt, nie als HTML.
export function el(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);

  for (const [name, value] of Object.entries(attributes)) {
    if (value === false || value === null || value === undefined) {
      continue;
    }
    element.setAttribute(name, value === true ? '' : value);
  }

  element.append(...children);
  return element;
}
