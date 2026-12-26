export function initDetailTask(content) {
  const taskTemplate = document.getElementById('detail-task');

  const clone = taskTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
