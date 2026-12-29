import { saveProjects } from '../../storage';
import { projects } from '../projects';
import { formatDateTime } from '../../utils/date';

export function initDetailNotes(content, project) {
  const notesTemplate = document.getElementById('detail-notes');

  const clone = notesTemplate.content.cloneNode(true);

  content.replaceChildren(clone);

  renderNotes(content, project);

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

function renderNotes(content, project) {
  const noteContent = document.getElementById('note-content');
  const noteCardTemplate = document.getElementById('note-card');

  if (project.notes.length === 0) return;

  project.notes.forEach((note) => {
    const clone = noteCardTemplate.content.cloneNode(true);

    clone.querySelector('.note-name').textContent = note.noteName;
    clone.querySelector('.note-category').textContent = note.noteCategory;
    clone.querySelector('.note-text').textContent = note.noteContent;
    clone.querySelector('.note-timestamp').textContent = formatDateTime(
      note.updatedAt,
    );

    clone.querySelector('.edit-note').addEventListener('click', () => {
      editNoteForm(content, project, note);
    });

    clone.querySelector('.delete-note').addEventListener('click', () => {
      deleteNote(project, note.id);
      initDetailNotes(content, project);
    });

    noteContent.appendChild(clone);
  });
}

function editNoteForm(content, project, note) {
  const editNoteTemplate = document.getElementById('note-form-template');
  const clone = editNoteTemplate.content.cloneNode(true);

  clone.querySelector('#note-name').value = note.noteName;
  clone.querySelector('#note-category').value = note.noteCategory;
  clone.querySelector('#note-content').value = note.noteContent;

  content.replaceChildren(clone);

  const form = document.getElementById('note-form');
  const cancelNote = document.getElementById('cancel-note');
  cancelNote.addEventListener('click', () => {
    initDetailNotes(content, project);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    editNote(note, project, form);

    initDetailNotes(content, project);
  });
}

function editNote(note, project, form) {
  const formData = new FormData(form);

  Object.assign(note, Object.fromEntries(formData));

  note.updatedAt = new Date().toISOString();
  project.updatedAt = note.updatedAt;

  saveProjects(projects);
}

function deleteNote(project, noteId) {
  const index = project.notes.findIndex((note) => note.id === noteId);

  if (index === -1) return;

  project.notes.splice(index, 1);
  saveProjects(projects);
}
