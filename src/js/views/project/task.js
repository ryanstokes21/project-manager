import { saveProjects } from '../../storage';
import { projects } from '../projects';

export function initDetailTask(content, project) {
  const taskTemplate = document.getElementById('detail-task-template');

  const clone = taskTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const addTask = document.getElementById('add-project-task');

  addTask.addEventListener('click', () => {
    renderTaskForm(content, project);
  });
}

function renderTaskForm(content, project) {
  const taskFormTemplate = document.getElementById('task-form-template');
  const clone = taskFormTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const cancelTask = document.getElementById('cancel-task');
  const form = document.getElementById('task-form');

  cancelTask.addEventListener('click', () => {
    initDetailTask(content, project);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    createTask(form, project);
    initDetailTask(content, project);
  });
}

function createTask(form, project) {
  const formData = new FormData(form);

  const task = {
    id: crypto.randomUUID,
    ...Object.fromEntries(formData),

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  project.tasks.push(task);
  project.updatedAt = new Date().toISOString();

  saveProjects(projects);
}
