// Alte Adressen aus der Zeit der einseitigen Version (index.html#plantbuddy usw.)
// und von der früheren Seite ueber-mich.html führen auf die neuen Seiten.
const projectIds = ['plantbuddy', 'skillswap', 'parkprime', 'homelab', 'portal-islands', 'dashboard', 'escape-the-tide'];
const oldTargets = {
  '#projekte': 'projekte.html',
  '#skills': 'mein-weg.html#skills',
  '#mein-weg': 'mein-weg.html#mein-weg',
  '#ueber-mich': 'mein-weg.html',
  '#hobbys': 'hobbys.html',
};

export function redirectLegacyAddresses() {
  if (!document.querySelector('.hero, [data-legacy-redirect]') || !location.hash) {
    return;
  }

  const id = location.hash.slice(1).replace(/-title$/, '');
  const target = projectIds.includes(id) ? 'projekte.html#' + id : oldTargets[location.hash];

  if (target) {
    // Eine gewählte Sprache (?lang=en) bleibt bei der Umleitung erhalten.
    const [page, hash] = target.split('#');
    location.replace(page + location.search + (hash ? '#' + hash : ''));
  }
}
