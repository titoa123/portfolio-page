// Einstieg: Jedes Modul prüft selbst, ob seine Elemente auf der Seite vorhanden sind.
// Die Sprache wird zuerst gesetzt, damit alle späteren Texte in der richtigen Sprache erscheinen.
import { initFooterYear } from './footer.js';
import { redirectLegacyAddresses } from './redirect.js';
import { initTimeline } from './timeline.js';
import { initPrototype } from './prototype.js';
import { initGithub } from './github.js';
import { initLanguage } from './i18n.js';
import { initLanguageSwitch } from './language-switch.js';

redirectLegacyAddresses();
initFooterYear();
initTimeline();
initPrototype();
await initLanguage();
initLanguageSwitch();
initGithub();
