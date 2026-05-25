import { subDays, isToday } from "date-fns";
import { formatDateKey } from "./dateUtils";

/**
 * Calculate current streak for a habit.
 * Strategy: count backwards from today (or yesterday if today is unchecked).
 * This way a streak doesn't "break" just because you haven't checked today yet.
 */
export function calculateStreak(completions) {
  if (!completions || completions.length === 0) return 0;

  const completionSet = new Set(completions);
  const today = new Date();
  const todayKey = formatDateKey(today);
  const todayChecked = completionSet.has(todayKey);

  // Start counting from today if checked, otherwise from yesterday
  let checkDate = todayChecked ? today : subDays(today, 1);
  let streak = 0;

  while (true) {
    const key = formatDateKey(checkDate);
    if (completionSet.has(key)) {
      streak++;
      checkDate = subDays(checkDate, 1);
    } else {
      break;
    }
  }

  return streak;
}

export function getStreakEmoji(streak) {
  if (streak === 0) return "";
  if (streak >= 30) return "👑";
  if (streak >= 14) return "🔥";
  if (streak >= 7) return "⚡";
  if (streak >= 3) return "✨";
  return "🌱";
}
