export function initDetailOverview(content, project) {
  const overviewTemplate = document.getElementById('detail-overview');

  const clone = overviewTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
