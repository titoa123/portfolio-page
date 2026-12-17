// Skills und Projekte: Die Matrix entsteht aus zwei vorhandenen Quellen.
// Die Skill-Gruppen und Skill-Namen stehen schon im HTML (Abschnitt «Skills»),
// die Zuordnung zu Projekten kommt aus data/projects.json (Technologien und Feld «skills»).
// Es werden nur belegte Zuordnungen angezeigt, keine Bewertungen. Ohne JavaScript bleibt
// der Abschnitt ausgeblendet, die Links bei den einzelnen Skills ersetzen ihn dann.
import { el } from './dom.js';
import { loadProjects } from './projects.js';

function readSkillGroups(skillList) {
  return [...skillList.querySelectorAll('.skill')].map((group) => ({
    name: group.querySelector('h3').textContent,
    skills: [...group.querySelectorAll('.tools li')].map((tag) => tag.textContent),
  }));
}

function usedIn(skill, projects) {
  return projects.filter((project) => (project.tools ?? []).includes(skill) || (project.skills ?? []).includes(skill));
}

function renderMatrix(groups, projects) {
  const columns = projects.length + 1;
  const head = el('tr', {},
    el('th', { scope: 'col' }, 'Skill'),
    ...projects.map((project) => el('th', { scope: 'col' },
      el('a', { href: 'projekte.html#' + project.id }, project.name))));
  const body = [];

  for (const group of groups) {
    const rows = group.skills
      .map((skill) => ({ skill, used: usedIn(skill, projects) }))
      .filter((row) => row.used.length > 0);

    if (rows.length === 0) {
      continue;
    }

    body.push(el('tbody', {},
      el('tr', { class: 'matrix-group' }, el('th', { scope: 'colgroup', colspan: columns }, group.name)),
      ...rows.map(({ skill, used }) => el('tr', {},
        el('th', { scope: 'row' }, skill),
        ...projects.map((project) => used.includes(project)
          ? el('td', { class: 'matrix-yes' },
            el('span', { class: 'matrix-dot', 'aria-hidden': 'true' }, '●'),
            el('span', { class: 'matrix-name' }, project.name))
          : el('td', { class: 'matrix-no' }))))));
  }

  return body.length === 0 ? null : el('table', { class: 'matrix' },
    el('caption', { class: 'visually-hidden' }, 'Skills nach Projekten'),
    el('thead', {}, head),
    ...body);
}

export async function initSkillMatrix() {
  const section = document.querySelector('#skill-matrix');
  const skillList = document.querySelector('.skill-list');

  if (!section || !skillList) {
    return;
  }

  try {
    const projects = await loadProjects();
    const table = renderMatrix(readSkillGroups(skillList), projects);

    if (table) {
      section.querySelector('[data-matrix]').replaceChildren(table);
      section.hidden = false;
    }
  } catch {
    // Der Abschnitt bleibt ausgeblendet.
  }
}
