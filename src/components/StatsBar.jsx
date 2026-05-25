import { calculateStreak } from "../utils/streakUtils";
import { formatDateKey, isFutureDate } from "../utils/dateUtils";

export default function StatsBar({ habits, weekDays }) {
  if (habits.length === 0) return null;

  const weekKeys = weekDays.filter((d) => !isFutureDate(d)).map((d) => formatDateKey(d));
  const totalPossible = habits.length * weekKeys.length;
  const totalDone = habits.reduce((sum, h) => {
    return sum + weekKeys.filter((k) => (h.completions || []).includes(k)).length;
  }, 0);
  const pct = totalPossible > 0 ? Math.round((totalDone / totalPossible) * 100) : 0;
  const bestStreak = habits.reduce((b, h) => Math.max(b, calculateStreak(h.completions || [])), 0);

  return (
    <div className="flex items-center gap-4 sm:gap-6 px-4 py-3 bg-gray-50 border-t border-gray-100 flex-wrap">
      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
        This week
        <span className="font-semibold text-brand-600">{pct}%</span>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
        Best streak
        <span className="font-semibold text-orange-500">{bestStreak}d</span>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
        Habits
        <span className="font-semibold text-gray-700">{habits.length}</span>
      </div>
      <div className="flex-1 min-w-[60px] h-1 rounded-full bg-gray-200 overflow-hidden">
        <div className="h-full bg-brand-400 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
          role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} />
      </div>
    </div>
  );
}
