export function weddingCountdown(
  date: string,
  timeZone: string,
  now = new Date(),
) {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  // Compare calendar dates at UTC midnight so daylight saving never changes the day count.
  const days = (Date.parse(date) - Date.parse(today)) / 86400000;
  if (days === 0) return "Today is your wedding day";
  const count = Math.abs(days);
  const duration = count + (count === 1 ? " day" : " days");
  return days > 0 ? duration + " to go" : "Celebrated " + duration + " ago";
}
