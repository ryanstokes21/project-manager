import { saveProjects, loadProjects } from '../storage.js';

import { initProjectDetail } from './project/project-detail.js';

export const projects = loadProjects();

export function initProjects(content) {
  const projectsTemplate = document.getElementById('projects');
  const clone = projectsTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  console.log(projects);

  renderProjects(projects, content);

  const addProjectsBtn = document.getElementById('add-project');

  addProjectsBtn.addEventListener('click', () => {
    renderProjectForm(content, projects);
  });
}

function renderProjectForm(content, projects) {
  const formTemplate = document.getElementById('project-form');
  const clone = formTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const cancelProjectBtn = document.getElementById('cancel-project');
  const form = document.getElementById('create-project-form');

  cancelProjectBtn.addEventListener('click', () => {
    initProjects(content);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    createProject(projects, form);

    initProjects(content);
  });
}

function createProject(projects, form) {
  const formData = new FormData(form);

  const project = {
    id: crypto.randomUUID(),
    ...Object.fromEntries(formData),

    notes: [],
    resources: [],
    tasks: [],
    planning: {},
    phases: [],

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  projects.push(project);
  saveProjects(projects);
}

function renderProjects(projects, content) {
  const projectsList = document.getElementById('projects-list');
  const cardTemplate = document.getElementById('project-card');

  if (projects.length === 0) return;

  projectsList.replaceChildren();

  projects.forEach((project) => {
    const clone = cardTemplate.content.cloneNode(true);

    clone.querySelector('.project-name').textContent = project.name;

    const status = clone.querySelector('.project-status');
    status.textContent = project.status;
    status.dataset.status = project.status;

    clone.querySelector('.project-description').textContent =
      project.description;

    clone.querySelector('.project-type').textContent = project.type;

    const priority = clone.querySelector('.project-priority');
    priority.textContent = project.priority;
    priority.dataset.priority = project.priority;

    const btn = clone.querySelector('.view-project');

    btn.addEventListener('click', () => {
      initProjectDetail(content, project);
    });

    projectsList.appendChild(clone);
  });
}
