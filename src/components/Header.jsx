import { getWeekRangeLabel, isCurrentWeek, getNextWeek, getPrevWeek } from "../utils/dateUtils";

export default function Header({ weekDate, onPrevWeek, onNextWeek, onThisWeek }) {
  const onCurrentWeek = isCurrentWeek(weekDate);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-brand-400 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8.5L6 11.5L13 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-semibold text-gray-900 text-sm hidden sm:block">Habits</span>
        </div>

        {/* Week Nav */}
        <div className="flex items-center gap-2">
          <button onClick={onPrevWeek} aria-label="Previous week"
            className="w-8 h-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-200">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="text-center min-w-[150px]">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Week</p>
            <p className="text-sm font-semibold text-gray-900">{getWeekRangeLabel(weekDate)}</p>
          </div>
          <button onClick={onNextWeek} aria-label="Next week"
            className="w-8 h-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-200">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* This week btn */}
        <button onClick={onThisWeek} disabled={onCurrentWeek} aria-label="Go to current week"
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-brand-200 shrink-0 ${
            onCurrentWeek
              ? "opacity-0 pointer-events-none"
              : "bg-brand-50 text-brand-600 border border-brand-100 hover:bg-brand-100"
          }`}>
          This week
        </button>
      </div>
    </header>
  );
}
