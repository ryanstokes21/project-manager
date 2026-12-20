export function initProjects(content) {
  const projectsTemplate = document.getElementById('projects');
  const clone = projectsTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const addProjectsBtn = document.getElementById('add-project');

  addProjectsBtn.addEventListener('click', () => {
    renderProjectForm(content);
  });
}

function renderProjectForm(content) {
  const formTemplate = document.getElementById('project-form');
  const clone = formTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const cancelProjectBtn = document.getElementById('cancel-project');
  const form = document.getElementById('create-project-form');

  cancelProjectBtn.addEventListener('click', (e) => {
    initProjects(content);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    console.log('project created');

    initProjects(content);
  });
}
