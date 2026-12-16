// Aktualisiert das Jahr im Footer. Ohne JavaScript bleibt der statische Wert stehen.
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// Alte Adressen aus der Zeit der einseitigen Version (index.html#plantbuddy usw.)
// führen auf die neue Seite mit demselben Fragment.
const projectIds = ['plantbuddy', 'skillswap', 'parkprime', 'homelab', 'portal-islands', 'dashboard', 'escape-the-tide'];
const oldTargets = {
  '#projekte': 'projekte.html',
  '#skills': 'ueber-mich.html#skills',
  '#mein-weg': 'ueber-mich.html#mein-weg',
  '#ueber-mich': 'ueber-mich.html#mein-weg',
  '#hobbys': 'ueber-mich.html#hobbys',
};

if (document.querySelector('.hero') && location.hash) {
  const id = location.hash.slice(1).replace(/-title$/, '');
  const target = projectIds.includes(id) ? 'projekte.html#' + id : oldTargets[location.hash];

  if (target) {
    location.replace(target);
  }
}
