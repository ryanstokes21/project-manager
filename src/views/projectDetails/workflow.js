export function initDetailWorkflow(content) {
  const workflowTemplate = document.getElementById('detail-workflow');

  const clone = workflowTemplate.content.cloneNode(true);

  content.replaceChildren(clone);
}
