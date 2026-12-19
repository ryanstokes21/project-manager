export function initIdeas(content) {
  const calendarTemplate = document.getElementById('ideas');
  const clone = calendarTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
