import { saveProjects } from '../../storage';
import { projects } from '../projects';
import { formatDateTime } from '../../utils/date';

export function initDetailNotes(content, project) {
  const notesTemplate = document.getElementById('detail-notes');

  const clone = notesTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  renderNotes(project);

  const addNote = document.getElementById('add-note');

  addNote.addEventListener('click', () => {
    renderNotesForm(content, project);
  });
}

function renderNotesForm(content, project) {
  const noteFromTemplate = document.getElementById('note-form-template');
  const clone = noteFromTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  const cancelNote = document.getElementById('cancel-note');
  const form = document.getElementById('note-form');

  cancelNote.addEventListener('click', () => {
    initDetailNotes(content, project);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    createNote(form, project);
    initDetailNotes(content, project);
  });
}

function createNote(form, project) {
  const formData = new FormData(form);

  const note = {
    id: crypto.randomUUID(),
    ...Object.fromEntries(formData),

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  project.notes.push(note);
  project.updatedAt = new Date().toISOString();

  saveProjects(projects);
}

function renderNotes(project) {
  const noteContent = document.getElementById('note-content');
  const noteCardTemplate = document.getElementById('note-card');

  if (project.notes.length === 0) return;

  project.notes.forEach((note) => {
    const clone = noteCardTemplate.content.cloneNode(true);

    clone.querySelector('.note-name').textContent = note.noteName;
    clone.querySelector('.note-category').textContent = note.noteCategory;
    clone.querySelector('.note-text').textContent = note.noteContent;
    clone.querySelector('.note-timestamp').textContent = formatDateTime(
      project.updatedAt,
    );

    noteContent.appendChild(clone);
  });
}
