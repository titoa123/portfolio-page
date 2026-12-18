// Wird im Kopf jeder Seite geladen (ohne Modul, damit es vor dem ersten Zeichnen läuft).
// Merkt vor, dass die Seite gleich auf Englisch umgestellt wird, und blendet sie bis dahin aus,
// damit nicht kurz der deutsche Text aufblitzt. Ohne JavaScript passiert nichts davon,
// die Seite bleibt auf Deutsch lesbar. Die eigentliche Spracherkennung steht in js/i18n.js.
(function () {
  var root = document.documentElement;
  var wantsEnglish = /[?&]lang=en(&|$)/.test(location.search);

  if (!/[?&]lang=/.test(location.search)) {
    try {
      wantsEnglish = localStorage.getItem('portfolio-lang') === 'en';
    } catch (error) {
      // Speicher nicht verfügbar (z. B. blockiert): dann gilt Deutsch.
    }
  }

  root.classList.add('js');
  if (wantsEnglish) {
    root.classList.add('i18n-pending');
    // Sicherung: Kommt die Übersetzung nicht, wird die Seite trotzdem gezeigt.
    setTimeout(function () { root.classList.remove('i18n-pending'); }, 3000);
  }
})();
