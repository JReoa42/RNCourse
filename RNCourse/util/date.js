// Returns a date string in YYYY-MM-DD format.
// padStart(2, "0") ensures single-digit months/days get a leading zero (e.g. "01" not "1").
export function getFormattedDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

// Returns a new Date that is `days` days before the given date.
// Used by RecentExpenses to find the cutoff date for the last 7 days.
export function getDateMinusDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
}
