export function initDetailResources(content) {
  const resourcesTemplate = document.getElementById('detail-resources');

  const clone = resourcesTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
