/**
 * utils/date.js
 *
 * Date-related helper functions. Centralised here so display logic
 * is consistent across all components.
 */

/** Returns true if the given ISO date string is strictly before today. */
export function isOverdue(dueDateStr) {
  if (!dueDateStr) return false;
  const due = new Date(dueDateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

/** Formats an ISO date string to a readable short form, e.g. "Jun 15, 2025" */
export function formatDate(dueDateStr) {
  if (!dueDateStr) return null;
  return new Date(dueDateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Returns a relative label like "Due today", "3 days left", "2 days overdue" */
export function relativeDue(dueDateStr) {
  if (!dueDateStr) return null;
  const due = new Date(dueDateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  const diff = Math.round((due - today) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Due today";
  if (diff === 1) return "Due tomorrow";
  if (diff === -1) return "1 day overdue";
  if (diff > 0) return `${diff} days left`;
  return `${Math.abs(diff)} days overdue`;
}
