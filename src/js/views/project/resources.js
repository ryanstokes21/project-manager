import { saveProjects } from '../../storage';
import { projects } from '../projects';

export function initDetailResources(content, project) {
  const resourcesTemplate = document.getElementById('detail-resources');

  const clone = resourcesTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const addResource = document.getElementById('add-resource');
  addResource.addEventListener('click', () => {
    renderResourceForm(content, project);
  });
}

function renderResourceForm(content, project) {
  const resourceFormTemplate = document.getElementById(
    'resource-form-template',
  );
  const clone = resourceFormTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const cancelResource = document.getElementById('cancel-resource');
  const form = document.getElementById('resource-form');

  cancelResource.addEventListener('click', () => {
    initDetailResources(content);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    createResource(form, project);
    initDetailResources(content, project);
  });
}

function createResource(form, project) {
  const formData = new FormData(form);

  const resource = {
    id: crypto.randomUUID(),
    ...Object.fromEntries(formData),

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  project.resources.push(resource);
  project.updatedAt = new Date().toISOString();

  saveProjects(projects);
}
