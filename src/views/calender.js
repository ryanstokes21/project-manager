export function initCalendar(content) {
  const calendarTemplate = document.getElementById('calendar');
  const clone = calendarTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
