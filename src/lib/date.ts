export const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }) : '';