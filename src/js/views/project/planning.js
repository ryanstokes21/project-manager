import { saveProjects } from '../../storage';
import { projects } from '../projects';

export function initDetailPlanning(content, project) {
  const planningTemplate = document.getElementById('detail-planning');

  const clone = planningTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  renderDefinitionContent(project);

  let isEditing = false;

  const editBtn = document.getElementById('edit-definition');

  editBtn.addEventListener('click', () => {
    if (!isEditing) {
      editDefinitionContent(project);
      editBtn.textContent = 'Save';
      isEditing = true;
    } else {
      saveDefinitionContent(project);
      editBtn.textContent = 'Edit';
      isEditing = false;
    }
  });
}

function editDefinitionContent(project) {
  const definitionContent = document.getElementById('definition-content');

  const ddElements = definitionContent.querySelectorAll('dd');

  ddElements.forEach((dd) => {
    const textarea = document.createElement('textarea');
    textarea.value = project.planning[dd.dataset.field] ?? '';
    Object.assign(textarea.dataset, dd.dataset);
    dd.replaceWith(textarea);
  });
}

function saveDefinitionContent(project) {
  const definitionContent = document.getElementById('definition-content');

  const textareaElements = definitionContent.querySelectorAll('textarea');

  textareaElements.forEach((textarea) => {
    const dd = document.createElement('dd');
    const field = textarea.dataset.field;
    project.planning[field] = textarea.value;

    dd.dataset.field = field;
    dd.textContent = textarea.value.trim();
    textarea.replaceWith(dd);
  });

  project.updatedAt = new Date().toISOString();

  saveProjects(projects);
}

function renderDefinitionContent(project) {
  const ddElements = document.querySelectorAll('#definition-content dd');

  ddElements.forEach((dd) => {
    dd.textContent = project.planning[dd.dataset.field] || 'Not defined yet.';
  });
}
