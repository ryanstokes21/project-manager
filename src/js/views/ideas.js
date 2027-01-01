import { loadIdeas, saveIdeas } from '../storage';
import { formatDate } from '../utils/date';

const ideas = loadIdeas();

export function initIdeas(content) {
  const calendarTemplate = document.getElementById('ideas-template');
  const clone = calendarTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  console.log(ideas);

  renderIdeas(content);

  const addIdea = document.getElementById('add-idea');

  addIdea.addEventListener('click', () => {
    renderIdeasForm(content);
  });
}

function renderIdeasForm(content) {
  const ideasFromTemplate = document.getElementById('ideas-form-template');
  const clone = ideasFromTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const cancelIdea = document.getElementById('cancel-idea');
  const form = document.getElementById('idea-form');

  cancelIdea.addEventListener('click', () => {
    initIdeas(content);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    createIdea(form);
    initIdeas(content);
  });
}

function createIdea(form) {
  const formData = new FormData(form);

  const idea = {
    id: crypto.randomUUID(),
    ...Object.fromEntries(formData),
    projectId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  ideas.push(idea);
  saveIdeas(ideas);
}

function renderIdeas(content) {
  const ideasContent = document.getElementById('ideas-content');
  const ideaCardTemplate = document.getElementById('idea-card-template');

  if (ideas.length === 0) return;

  ideasContent.replaceChildren();

  ideas.forEach((idea) => {
    const clone = ideaCardTemplate.content.cloneNode(true);

    clone.querySelector('.idea-name').textContent = idea.ideaName;
    clone.querySelector('.idea-status').textContent = idea.ideaStatus;
    clone.querySelector('.idea-type').textContent = idea.ideaType;
    clone.querySelector('.idea-description').textContent = idea.ideaDescription;
    clone.querySelector('.idea-priority').textContent = idea.ideaPriority;
    clone.querySelector('.idea-created').textContent = formatDate(
      idea.updatedAt,
    );

    clone.querySelector('.edit-idea').addEventListener('click', () => {
      editIdeaForm(content, idea);
    });

    clone.querySelector('.delete-idea').addEventListener('click', () => {
      deleteIdea(idea.id);
      initIdeas(content);
    });

    ideasContent.appendChild(clone);
  });
}

function editIdeaForm(content, idea) {
  const ideasFromTemplate = document.getElementById('ideas-form-template');
  const clone = ideasFromTemplate.content.cloneNode(true);

  clone.querySelector('#idea-name').value = idea.ideaName;
  clone.querySelector('#idea-description').value = idea.ideaDescription;
  clone.querySelector('#idea-type').value = idea.ideaType;
  clone.querySelector('#idea-status').value = idea.ideaStatus;
  clone.querySelector('#idea-priority').value = idea.ideaPriority;

  content.replaceChildren(clone);

  const cancelIdea = document.getElementById('cancel-idea');
  const form = document.getElementById('idea-form');

  cancelIdea.addEventListener('click', () => {
    initIdeas(content);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    editIdea(form, idea);
    initIdeas(content);
  });
}

function editIdea(form, idea) {
  const formData = new FormData(form);

  Object.assign(idea, Object.fromEntries(formData));

  idea.updatedAt = new Date().toISOString();

  saveIdeas(ideas);
}

function deleteIdea(ideaId) {
  const index = ideas.findIndex((idea) => idea.id === ideaId);

  if (index === -1) return;

  ideas.splice(index, 1);
  saveIdeas(ideas);
}
