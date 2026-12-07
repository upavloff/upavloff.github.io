// Accepts YYYY-MM-DD or YYYY-MM; shows the day only when it is known.
export const formatDate = (value) => new Intl.DateTimeFormat('en', {
  year: 'numeric', month: 'short', ...(value.length === 10 ? { day: 'numeric' } : {}), timeZone: 'UTC',
}).format(new Date(value));
