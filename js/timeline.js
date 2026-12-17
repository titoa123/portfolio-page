// Mein Weg: Die goldene Linie des Zeitstrahls füllt sich beim Scrollen.
// Ohne JavaScript oder bei reduzierter Bewegung bleibt sie vollständig gefüllt.
export function initTimeline() {
  const timeline = document.querySelector('.timeline');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!timeline) {
    return;
  }

  const steps = [...timeline.children];
  let framePending = false;

  // Punktmitte liegt .85rem unter dem Oberrand eines Schritts
  const dotOffset = () => parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.85;

  const updateProgress = () => {
    framePending = false;
    const offset = dotOffset();
    const scrollY = window.scrollY;
    // Dokumentpositionen der Punkte (Mitte)
    const dots = steps.map((step) => step.getBoundingClientRect().top + scrollY + offset);
    const firstDot = dots[0];
    const lastDot = dots[dots.length - 1];

    // Die Füllung folgt linear der Scrollstrecke: Beim Scrollen ab Seitenanfang beginnt sie sofort,
    // und der letzte Punkt wird erreicht, wenn er auf etwa 55 % der Fensterhöhe steht.
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const endScroll = Math.min(Math.max(lastDot - window.innerHeight * 0.55, 1), Math.max(maxScroll, 1));
    const progress = Math.min(1, scrollY / endScroll);
    const fillEdge = firstDot + (lastDot - firstDot) * progress;

    steps.forEach((step, index) => {
      const height = step.getBoundingClientRect().height;
      const fill = Math.min(1, Math.max(0, (fillEdge - dots[index]) / height));

      step.style.setProperty('--fill', fill.toFixed(3));
      step.classList.toggle('is-reached', dots[index] <= fillEdge + 0.5);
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
