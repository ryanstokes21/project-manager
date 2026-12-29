import { initProjects, projects } from '../projects.js';
import { initDetailOverview } from './overview.js';
import { initDetailPlanning } from './planning.js';
import { initDetailWorkflow } from './workflow.js';
import { initDetailTask } from './task.js';
import { initDetailNotes } from './notes.js';
import { initDetailResources } from './resources.js';
import { saveProjects } from '../../storage.js';

export function initProjectDetail(content, project) {
  const projectDetailTemplate = document.getElementById('project-detail');
  const clone = projectDetailTemplate.content.cloneNode(true);

  clone.querySelector('.detail-project-name').textContent = project.name;

  clone.querySelector('.detail-project-type').textContent = project.type;

  content.replaceChildren(clone);

  const buttons = document.querySelectorAll('button[data-tab]');
  const backBtn = document.getElementById('back-to-projects');
  const editBtn = document.getElementById('edit-project');

  backBtn.addEventListener('click', () => {
    initProjects(content);
  });

  editBtn.addEventListener('click', () => {
    editForm(content, project);
  });

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      renderTab(button.dataset.tab, project);
    });
  });

  renderTab('overview', project);
}

function renderTab(tab, project) {
  const projectDetailContent = document.getElementById(
    'project-detail-content',
  );
  switch (tab) {
    case 'overview':
      initDetailOverview(projectDetailContent, project);
      break;
    case 'planning':
      initDetailPlanning(projectDetailContent, project);
      break;
    case 'workflow':
      initDetailWorkflow(projectDetailContent, project);
      break;
    case 'tasks':
      initDetailTask(projectDetailContent, project);
      break;
    case 'notes':
      initDetailNotes(projectDetailContent, project);
      break;
    case 'resources':
      initDetailResources(projectDetailContent, project);
      break;
    default:
      return;
  }
}

function editForm(content, project) {
  const editFormTemplate = document.getElementById('project-form');
  const clone = editFormTemplate.content.cloneNode(true);

  clone.querySelector('#form-name').textContent = 'Edit Project';
  clone.querySelector('#form-description').textContent =
    'Edit the basic information about your existing project.';

  clone.querySelector('#project-name').value = project.name;
  clone.querySelector('#project-description').value = project.description;
  clone.querySelector('#project-type').value = project.type;
  clone.querySelector('#project-status').value = project.status;
  clone.querySelector('#project-priority').value = project.priority;
  clone.querySelector('#project-start').value = project.startDate;
  clone.querySelector('#project-target-end').value = project.targetEndDate;
  clone.querySelector('#create-project').textContent = 'Save Project';

  content.replaceChildren(clone);

  const cancelProjectBtn = document.getElementById('cancel-project');
  const form = document.getElementById('create-project-form');

  cancelProjectBtn.addEventListener('click', () => {
    initProjectDetail(content, project);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    editProject(project, form);

    initProjectDetail(content, project);
  });
}

function editProject(project, form) {
  const formData = new FormData(form);

  Object.assign(project, Object.fromEntries(formData));

  project.updatedAt = new Date().toISOString();

  saveProjects(projects);
}
