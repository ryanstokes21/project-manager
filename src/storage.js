const PROJECTS_KEY = 'projects';

export function saveProjects(project) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(project));
}

export function loadProjects() {
  return JSON.parse(localStorage.getItem(PROJECTS_KEY)) ?? [];
}
