// Einstieg: Jedes Modul prüft selbst, ob seine Elemente auf der Seite vorhanden sind.
import { initFooterYear } from './footer.js';
import { redirectLegacyAddresses } from './redirect.js';
import { initTimeline } from './timeline.js';
import { initProjects } from './projects.js';
import { initGithub } from './github.js';

initFooterYear();
redirectLegacyAddresses();
initTimeline();
initProjects();
initGithub();
