// Aktualisiert das Jahr im Footer. Ohne JavaScript bleibt der statische Wert stehen.
export function initFooterYear() {
  const yearElement = document.querySelector('#year');

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}
