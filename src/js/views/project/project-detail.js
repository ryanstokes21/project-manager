import { initProjects } from '../projects.js';
import { initDetailOverview } from './overview.js';
import { initDetailPlanning } from './planning.js';
import { initDetailWorkflow } from './workflow.js';
import { initDetailTask } from './task.js';
import { initDetailNotes } from './notes.js';
import { initDetailResources } from './resources.js';

export function initProjectDetail(content, project) {
  const projectDetailTemplate = document.getElementById('project-detail');
  const clone = projectDetailTemplate.content.cloneNode(true);

  clone.querySelector('.detail-project-name').textContent = project.name;

  clone.querySelector('.detail-project-type').textContent = project.type;

  content.replaceChildren(clone);

  const buttons = document.querySelectorAll('button[data-tab]');

  const backBtn = document.getElementById('back-to-projects');

  backBtn.addEventListener('click', () => {
    initProjects(content);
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
