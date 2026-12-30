import { saveProjects } from '../../storage';
import { formatDateTime } from '../../utils/date';
import { projects } from '../projects';

export function initDetailResources(content, project) {
  const resourcesTemplate = document.getElementById('detail-resources');

  const clone = resourcesTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  renderResources(content, project);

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

function renderResources(content, project) {
  const resourceContent = document.getElementById('resource-content');
  const resourceCardTemplate = document.getElementById('resource-card');

  if (project.resources.length === 0) return;

  project.resources.forEach((resource) => {
    const clone = resourceCardTemplate.content.cloneNode(true);

    clone.querySelector('.resource-name').textContent = resource.resourceName;
    const url = clone.querySelector('.resource-link');
    url.href = resource.resourceLink;
    url.textContent = getDomainName(resource.resourceLink);
    clone.querySelector('.resource-category').textContent =
      resource.resourceCategory;
    clone.querySelector('.resource-text').textContent =
      resource.resourceDescription;
    clone.querySelector('.resource-timestamp').textContent = formatDateTime(
      resource.updatedAt,
    );

    clone.querySelector('.edit-resource').addEventListener('click', () => {
      editResourceForm(content, project, resource);
    });

    clone.querySelector('.delete-resource').addEventListener('click', () => {
      deleteResource(project, resource.id);
      initDetailResources(content, project);
    });

    resourceContent.appendChild(clone);
  });
}

function getDomainName(urlString) {
  try {
    const url = new URL(urlString);
    return url.hostname.replace(/^www\./, '');
  } catch (error) {
    return urlString;
  }
}

function editResourceForm(content, project, resource) {
  const editResourceTemplate = document.getElementById(
    'resource-form-template',
  );
  const clone = editResourceTemplate.content.cloneNode(true);

  clone.querySelector('#resource-name').value = resource.resourceName;
  clone.querySelector('#link').value = resource.resourceLink;
  clone.querySelector('#resource-category').value = resource.resourceCategory;
  clone.querySelector('#resource-description').value =
    resource.resourceDescription;

  content.replaceChildren(clone);

  const cancelResource = document.getElementById('cancel-resource');
  const form = document.getElementById('resource-form');

  cancelResource.addEventListener('click', () => {
    initDetailResources(content, project);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    editResource(form, project, resource);
    initDetailResources(content, project);
  });
}

function editResource(form, project, resource) {
  const formData = new FormData(form);

  Object.assign(resource, Object.fromEntries(formData));

  resource.updatedAt = new Date().toISOString();
  project.updatedAt = resource.updatedAt;

  saveProjects(projects);
}

function deleteResource(project, resourceId) {
  const index = project.resources.findIndex(
    (resource) => resource.id === resourceId,
  );

  if (index === -1) return;

  project.resources.splice(index, 1);
  saveProjects(projects);
}
