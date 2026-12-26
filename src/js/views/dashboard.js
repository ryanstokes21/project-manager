export function initDashboard(content) {
  const dashboardTemplate = document.getElementById('dashboard');
  const clone = dashboardTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
