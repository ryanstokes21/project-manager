import { initProjects } from '../projects';

export function initProjectDetail(content, project) {
  const projectDetailTemplate = document.getElementById('project-detail');
  const clone = projectDetailTemplate.content.cloneNode(true);

  clone.querySelector('.detail-project-name').textContent = project.name;

  clone.querySelector('.detail-project-type').textContent = project.type;

  content.replaceChildren(clone);

  const backBtn = document.getElementById('back-to-projects');

  backBtn.addEventListener('click', () => {
    initProjects(content);
  });
}

function renderDetailOverview() {}
