// Projektdaten: Die Projekte stehen in data/projects.json und werden damit auf der Projektseite
// und in der Auswahl der Startseite dargestellt. Das HTML enthält denselben Inhalt als Rückfall,
// damit die Seiten ohne JavaScript (oder wenn die Datei nicht lädt) lesbar bleiben.
import { el } from './dom.js';
import { rootPath, t } from './i18n.js';

// Je Sprache eine eigene Datei: projects.json (Deutsch) und projects.en.json (Englisch).
const dataUrl = new URL('../data/' + t.dataFile, import.meta.url);
let projectsPromise;

// Die Datei wird pro Seitenaufruf nur einmal geladen und von mehreren Modulen genutzt.
export function loadProjectData() {
  projectsPromise ??= fetch(dataUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error('projects.json: HTTP ' + response.status);
      }
      return response.json();
    });
  return projectsPromise;
}

function renderImage({ src, width, height, alt, lazy }) {
  // Bildpfade in den Daten gelten ab dem Hauptordner, englische Seiten liegen in en/.
  return el('img', { src: rootPath + src, width, height, loading: lazy ? 'lazy' : null, alt });
}

function renderPrototype({ embed, title, caption, linkText, linkHref }) {
  const [before, after] = caption.split('{link}');
  const link = el('a', { href: linkHref, target: '_blank', rel: 'noopener noreferrer' }, linkText);
  const iframe = el('iframe', { src: embed, title, loading: 'lazy', allowfullscreen: true });
  const note = el('p', { class: 'prototype-loading', role: 'status' }, t.prototypeLoading);
  const screen = el('div', { class: 'prototype-screen is-loading' }, iframe, note);

  // Bis der Prototyp geladen ist, bleibt der (sonst weisse) iframe unsichtbar und ein Hinweis steht dahinter.
  // Lädt er nach 15 Sekunden noch nicht, wird er trotzdem gezeigt, der Link darunter führt zu Figma.
  const showPrototype = () => {
    screen.classList.remove('is-loading');
    note.remove();
  };
  iframe.addEventListener('load', showPrototype, { once: true });
  setTimeout(showPrototype, 15000);

  return el('figure', { class: 'prototype' },
    el('div', { class: 'prototype-frame' }, screen),
    el('figcaption', {}, before, link, after));
}

function renderDetail({ label, value }) {
  const content = typeof value === 'string'
    ? value
    : el('a', { href: value.href, target: '_blank', rel: 'noopener noreferrer' }, value.text);

  return el('div', {}, el('dt', {}, label), el('dd', {}, content));
}

function renderArticle(project) {
  const intro = el('div', {},
    el('span', { class: 'project-kind' },
      el('span', { class: 'project-number', 'aria-hidden': 'true' }, project.nr),
      ' ' + project.art),
    el('h2', { id: project.id + '-title' }, project.name),
    el('p', {}, project.text));

  if (project.tools) {
    intro.append(el('ul', { class: 'tools', 'aria-label': t.technologies },
      ...project.tools.map((tool) => el('li', {}, tool))));
  }

  return el('article', { id: project.id, 'aria-labelledby': project.id + '-title' },
    intro,
    renderImage(project.bild),
    project.prototyp ? renderPrototype(project.prototyp) : '',
    el('details', { class: 'project-more' },
      el('summary', {}, t.projectDetails),
      el('dl', {}, ...project.details.map(renderDetail))));
}

function renderProjectPage(container, projects) {
  // Bereits aufgeklappte Projektdetails bleiben beim Austausch offen.
  const openIds = [...container.querySelectorAll('article')]
    .filter((article) => article.querySelector('details')?.open)
    .map((article) => article.id);
  const articles = projects.map(renderArticle);

  articles.forEach((article) => {
    if (openIds.includes(article.id)) {
      article.querySelector('details').open = true;
    }
  });
  container.replaceChildren(...articles);
}

function renderStartPicks(container, projects) {
  const picks = projects
    .filter((project) => project.startseite)
    .sort((a, b) => a.startseite.reihenfolge - b.startseite.reihenfolge);

  container.replaceChildren(...picks.map((project) =>
    el('li', {},
      el('a', { href: t.projectsPage + '#' + project.id },
        renderImage({ ...project.bild, lazy: true }),
        el('span', { class: 'pick-name' }, project.name),
        el('span', { class: 'pick-kind' }, project.startseite.label)))));
}

export async function initProjects() {
  const projectPage = document.querySelector('.project-details');
  const startPicks = document.querySelector('.project-picks');

  if (!projectPage && !startPicks) {
    return;
  }

  try {
    const { projekte: projects } = await loadProjectData();

    if (projectPage) {
      renderProjectPage(projectPage, projects);
    }
    if (startPicks) {
      renderStartPicks(startPicks, projects);
    }
  } catch {
    // Das statische HTML bleibt als Rückfall stehen.
  }
}
