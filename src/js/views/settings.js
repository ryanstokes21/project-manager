export function initSettings(content) {
  const calendarTemplate = document.getElementById('settings');
  const clone = calendarTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
