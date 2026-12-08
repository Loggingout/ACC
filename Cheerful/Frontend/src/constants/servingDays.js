// Day keys match the backend values; display order starts on Monday.
export const SERVING_DAYS = [
  { key: "mon", label: "Mon" },
  { key: "tue", label: "Tue" },
  { key: "wed", label: "Wed" },
  { key: "thu", label: "Thu" },
  { key: "fri", label: "Fri" },
  { key: "sat", label: "Sat" },
  { key: "sun", label: "Sun" },
];

// Indexed by Date.getDay() (0 = Sunday).
const KEY_BY_DAY_INDEX = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function isServedToday(availableDays, now = new Date()) {
  if (!Array.isArray(availableDays) || availableDays.length === 0) return true;
  return availableDays.includes(KEY_BY_DAY_INDEX[now.getDay()]);
}
