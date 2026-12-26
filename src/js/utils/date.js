export function formatDate(date) {
  if (!date) return 'Not set';

  const parsedDate = new Date(date.length === 10 ? `${date}T00:00:00` : date);

  return parsedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(date) {
  if (!date) return 'Not set';

  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
