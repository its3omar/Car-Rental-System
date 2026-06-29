// src/utils/index.js

/** Format a date string to locale-friendly display */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

/** Format a number as USD currency string */
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount ?? 0);

/** Check whether a date string represents a past date */
export const isPast = (dateStr) => new Date(dateStr) < new Date();

/** Calculate rental days between two ISO date strings */
export const rentalDays = (start, end) =>
  Math.max(0, Math.ceil((new Date(end) - new Date(start)) / 86400000));
