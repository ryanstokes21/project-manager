const PROJECTS_KEY = 'projects';
const IDEAS_KEY = 'ideas';

export function saveProjects(project) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(project));
}

export function loadProjects() {
  return JSON.parse(localStorage.getItem(PROJECTS_KEY)) ?? [];
}

export function saveIdeas(idea) {
  localStorage.setItem(IDEAS_KEY, JSON.stringify(idea));
}

export function loadIdeas() {
  return JSON.parse(localStorage.getItem(IDEAS_KEY)) ?? [];
}
