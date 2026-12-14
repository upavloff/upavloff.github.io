const monthAndYear = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', timeZone: 'UTC' });

export const formatMonth = (value) => monthAndYear.format(new Date(value));
