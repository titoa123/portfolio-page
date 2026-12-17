// Aktualisiert das Jahr im Footer. Ohne JavaScript bleibt der statische Wert stehen.
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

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

if (document.querySelector('.hero, [data-legacy-redirect]') && location.hash) {
  const id = location.hash.slice(1).replace(/-title$/, '');
  const target = projectIds.includes(id) ? 'projekte.html#' + id : oldTargets[location.hash];

  if (target) {
    location.replace(target);
  }
}

// Mein Weg: Die goldene Linie des Zeitstrahls füllt sich beim Scrollen.
// Ohne JavaScript oder bei reduzierter Bewegung bleibt sie vollständig gefüllt.
const timeline = document.querySelector('.timeline');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (timeline) {
  const steps = [...timeline.children];
  let framePending = false;

  // Punktmitte liegt .85rem unter dem Oberrand eines Schritts
  const dotOffset = () => parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.85;

  const updateProgress = () => {
    framePending = false;
    // Die Füllung reicht bis auf etwa die Mitte des sichtbaren Bereichs.
    const fillEdge = window.innerHeight * 0.55;
    const offset = dotOffset();

    steps.forEach((step) => {
      const box = step.getBoundingClientRect();
      const dotY = box.top + offset;
      const fill = Math.min(1, Math.max(0, (fillEdge - dotY) / box.height));

      step.style.setProperty('--fill', fill.toFixed(3));
      step.classList.toggle('is-reached', dotY <= fillEdge);
    });
  };

  const requestUpdate = () => {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(updateProgress);
    }
  };

  const applyMotionPreference = () => {
    if (reducedMotion.matches) {
      timeline.classList.remove('is-scroll-driven');
      steps.forEach((step) => {
        step.style.removeProperty('--fill');
        step.classList.remove('is-reached');
      });
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    } else {
      timeline.classList.add('is-scroll-driven');
      window.addEventListener('scroll', requestUpdate, { passive: true });
      window.addEventListener('resize', requestUpdate);
      updateProgress();
    }
  };

  reducedMotion.addEventListener('change', applyMotionPreference);
  applyMotionPreference();
}
