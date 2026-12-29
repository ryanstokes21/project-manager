import { saveProjects } from '../../storage.js';
import { formatDate, formatDateTime } from '../../utils/date.js';
import { initProjects, projects } from '../projects.js';

export function initDetailOverview(content, project) {
  const overviewTemplate = document.getElementById('detail-overview');

  const clone = overviewTemplate.content.cloneNode(true);

  renderOverviewContent(clone, project, content);

  content.replaceChildren(clone);

  const deleteProjectBtn = document.getElementById('delete-project');

  deleteProjectBtn.addEventListener('click', () => {
    deleteProject(project.id);
    initProjects(content);
  });
}

function renderOverviewContent(clone, project) {
  const status = clone.querySelector('#detail-status');
  status.textContent = project.status;
  status.dataset.status = project.status;

  const priority = clone.querySelector('#detail-priority');
  priority.textContent = project.priority;
  priority.dataset.priority = project.priority;

  clone.querySelector('#detail-start-date').textContent = formatDate(
    project.startDate,
  );

  clone.querySelector('#detail-target-date').textContent = formatDate(
    project.targetEndDate,
  );

  clone.querySelector('#detail-description').textContent = project.description;

  clone.querySelector('#detail-updated').textContent = formatDateTime(
    project.updatedAt,
  );
}

function deleteProject(projectId) {
  const index = projects.findIndex((project) => project.id === projectId);

  if (index === -1) return;

  projects.splice(index, 1);

  saveProjects(projects);
}
