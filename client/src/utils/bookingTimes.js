const label = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, "0");

  return `${hours % 12 || 12}:${rest} ${hours < 12 ? "AM" : "PM"}`;
};

// Half-hour visits from 8:00 AM, the last one starts at 3:30 PM
export const BOOKING_TIMES = Array.from({ length: 16 }, (_, index) => {
  const start = 8 * 60 + index * 30;
  const hours = String(Math.floor(start / 60)).padStart(2, "0");
  const minutes = String(start % 60).padStart(2, "0");

  return {
    value: `${hours}:${minutes}`,
    label: `${label(start)} - ${label(start + 30)}`,
  };
});
