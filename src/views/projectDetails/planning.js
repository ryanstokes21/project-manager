export function initDetailPlanning(content) {
  const planningTemplate = document.getElementById('detail-planning');

  const clone = planningTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
