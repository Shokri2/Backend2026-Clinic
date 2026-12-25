const DAY = { year: "numeric", month: "short", day: "numeric" };

export const formatDate = (date, { empty = "-", weekday = false } = {}) => {
  if (!date) return empty;

  // "2026-12-28" is a calendar day, so read it in local time
  const isDayOnly = /^\d{4}-\d{2}-\d{2}$/.test(date);
  const parsed = new Date(isDayOnly ? `${date}T00:00:00` : date);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString(
    "en-US",
    weekday ? { weekday: "short", ...DAY } : DAY,
  );
};

// "14:30" becomes "02:30 PM"
export const formatTime = (time) => {
  if (!time) return "No time";

  const [hours, minutes] = time.split(":").map(Number);

  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const initial = (name) => name?.charAt(0)?.toUpperCase();
