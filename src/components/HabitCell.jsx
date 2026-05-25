import { isTodayDate, isFutureDate } from "../utils/dateUtils";

export default function HabitCell({ date, checked, onToggle, habitName, dayLabel }) {
  const today = isTodayDate(date);
  const future = isFutureDate(date);

  return (
    <div
      role="checkbox"
      aria-checked={checked}
      aria-label={`${habitName} — ${dayLabel}${today ? " (today)" : ""}${future ? " (future, disabled)" : ""}`}
      tabIndex={future ? -1 : 0}
      onClick={() => !future && onToggle()}
      onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && !future) { e.preventDefault(); onToggle(); }}}
      className={`cell-base ${future ? "cell-future" : ""} ${today && !checked ? "cell-today" : ""} ${checked ? "cell-checked" : ""}`}
    >
      {checked && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="animate-check-pop">
          <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      {today && !checked && (
        <div className="w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden="true" />
      )}
    </div>
  );
}
