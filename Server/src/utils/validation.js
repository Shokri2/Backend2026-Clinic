const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isText = (value) => typeof value === "string" && value.trim() !== "";

export const isEmail = (value) => isText(value) && emailRegex.test(value.trim());

export const normalizeEmail = (value) => value.toLowerCase().trim();

export const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const pick = (source, keys) =>
  Object.fromEntries(
    keys.filter((key) => source?.[key] !== undefined).map((key) => [key, source[key]]),
  );

export const isDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

export const isTime = (value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

// Today's date in the clinic's time zone, as YYYY-MM-DD
export const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: process.env.CLINIC_TIMEZONE || "Asia/Amman",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export const checkSchedule = ({ date, time }) => {
  if (!date) return "Date is required";
  if (!time) return "Time is required";
  if (!isDate(date)) return "Date must be a valid YYYY-MM-DD date";
  if (!isTime(time)) return "Time must be in HH:MM format";
  if (date < today()) return "Date cannot be in the past";
  return null;
};
