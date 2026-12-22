import './css/style.css';
import './css/responsive.css';
import './css/forms.css';

import { initDashboard } from './views/dashboard.js';
import { initProjects } from './views/projects.js';
import { initTask } from './views/task.js';
import { initIdeas } from './views/ideas.js';
import { initSettings } from './views/settings.js';

const app = document.getElementById('app');
const appContent = document.getElementById('main-content');
const buttons = document.querySelectorAll('button[data-view]');
const sidebarToggle = document.querySelector('.sidebar-toggle');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    renderView(button.dataset.view);
  });
});

sidebarToggle.addEventListener('click', () => {
  const collapsed = app.classList.toggle('is-collapsed');
  sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
  sidebarToggle.setAttribute(
    'aria-label',
    collapsed ? 'Expand sidebar' : 'Collapse sidebar',
  );
});

function renderView(view) {
  switch (view) {
    case 'dashboard':
      initDashboard(appContent);
      break;
    case 'projects':
      initProjects(appContent);
      break;
    case 'task':
      initTask(appContent);
      break;
    case 'ideas':
      initIdeas(appContent);
      break;
    case 'settings':
      initSettings(appContent);
      break;
    default:
      return;
  }

  buttons.forEach((button) => {
    button.classList.toggle('active', button.dataset.view === view);
  });
}

renderView('dashboard');
