export function initProjects(content) {
  const projectsTemplate = document.getElementById('projects');
  const clone = projectsTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
