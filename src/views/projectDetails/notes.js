export function initDetailNotes(content) {
  const notesTemplate = document.getElementById('detail-notes');

  const clone = notesTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
