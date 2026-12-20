const projects = [];

export function initProjects(content) {
  const projectsTemplate = document.getElementById('projects');
  const clone = projectsTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  console.log(projects);
  const addProjectsBtn = document.getElementById('add-project');

  addProjectsBtn.addEventListener('click', () => {
    renderProjectForm(content, projects);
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

    createProject(form);

    initProjects(content);
  });
}

function createProject(form) {
  const formData = new FormData(form);

  const project = {
    id: crypto.randomUUID(),
    ...Object.fromEntries(formData),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  projects.push(project);
}
