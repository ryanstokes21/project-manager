import { saveProjects } from '../../storage';
import { projects } from '../projects';

export function initDetailTask(content, project) {
  const taskTemplate = document.getElementById('detail-task-template');

  const clone = taskTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  renderTasks(content, project);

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

function renderTasks(content, project) {
  const projectTaskContent = document.getElementById('project-task-content');
  const taskCardTemplate = document.getElementById('task-card-template');

  if (project.tasks.length === 0) return;

  project.tasks.forEach((task) => {
    const clone = taskCardTemplate.content.cloneNode(true);

    clone.querySelector('.task-name').textContent = task.taskName;
    clone.querySelector('.task-description').textContent = task.taskDescription;
    clone.querySelector('.task-status').textContent = task.taskStatus;
    clone.querySelector('.task-phase').taskContent = task.phaseId;
    clone.querySelector('.task-priority').textContent = task.taskPriority;
    clone.querySelector('.task-due-date').textContent = task.taskDueDate;

    clone.querySelector('.edit-task').addEventListener('click', () => {
      editTaskForm(content, project, task);
    });

    clone.querySelector('.delete-task').addEventListener('click', () => {
      deleteTask(project, task.id);
      initDetailTask(content, project);
    });

    projectTaskContent.appendChild(clone);
  });
}

function editTaskForm(content, project, task) {
  const taskFormTemplate = document.getElementById('task-form-template');
  const clone = taskFormTemplate.content.cloneNode(true);

  clone.querySelector('#task-name').value = task.taskName;
  clone.querySelector('#task-description').value = task.taskDescription;
  clone.querySelector('#task-status').value = task.phaseId;
  clone.querySelector('#task-priority').value = task.taskPriority;
  clone.querySelector('#task-due-date').value = task.taskDueDate;

  content.replaceChildren(clone);

  const cancelTask = document.getElementById('cancel-task');
  const form = document.getElementById('task-form');

  cancelTask.addEventListener('click', () => {
    initDetailTask(content, project);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    editTask(form, project, task);
    initDetailTask(content, project);
  });
}

function editTask(form, project, task) {
  const formData = new FormData(form);

  Object.assign(task, Object.fromEntries(formData));

  task.updatedAt = new Date().toISOString();
  project.updatedAt = task.updatedAt;

  saveProjects(projects);
}

function deleteTask(project, taskId) {
  const index = project.tasks.findIndex((task) => task.id === taskId);

  if (index === -1) return;

  project.tasks.splice(index, 1);
  saveProjects(projects);
}
