import {
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isToday,
  isFuture,
  isSameDay,
  addWeeks,
  subWeeks,
  isThisWeek,
} from "date-fns";

export const WEEK_START = 1; // Monday

export function getWeekDays(referenceDate) {
  const start = startOfWeek(referenceDate, { weekStartsOn: WEEK_START });
  const end = endOfWeek(referenceDate, { weekStartsOn: WEEK_START });
  return eachDayOfInterval({ start, end });
}

export function formatDayLabel(date) {
  return format(date, "EEE"); // Mon, Tue...
}

export function formatDayNum(date) {
  return format(date, "d");
}

export function formatMonthYear(date) {
  return format(date, "MMMM yyyy");
}

export function formatDateKey(date) {
  return format(date, "yyyy-MM-dd");
}

export function isTodayDate(date) {
  return isToday(date);
}

export function isFutureDate(date) {
  return isFuture(date) && !isToday(date);
}

export function isSameDayDate(d1, d2) {
  return isSameDay(d1, d2);
}

export function getNextWeek(date) {
  return addWeeks(date, 1);
}

export function getPrevWeek(date) {
  return subWeeks(date, 1);
}

export function isCurrentWeek(date) {
  return isThisWeek(date, { weekStartsOn: WEEK_START });
}

export function getWeekRangeLabel(date) {
  const start = startOfWeek(date, { weekStartsOn: WEEK_START });
  const end = endOfWeek(date, { weekStartsOn: WEEK_START });
  const startFmt = format(start, "MMM d");
  const endFmt = format(end, "MMM d");
  return `${startFmt} – ${endFmt}`;
}
