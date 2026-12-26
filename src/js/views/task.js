export function initTask(content) {
  const taskTemplate = document.getElementById('task');
  const clone = taskTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
