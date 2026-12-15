/** Today's date as YYYY-MM-DD in the user's local timezone (for date input `min`). */
export const getTodayISO = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');
};

/** Formats a YYYY-MM-DD string for display without shifting the day across timezones. */
export const formatISODate = (isoDate: string, locale: string) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};
