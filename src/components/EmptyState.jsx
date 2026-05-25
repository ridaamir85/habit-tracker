export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-4 text-center animate-fade-up">
      <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-5">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="3" y="7" width="22" height="17" rx="3" stroke="#7F77DD" strokeWidth="1.5"/>
          <path d="M3 12H25" stroke="#7F77DD" strokeWidth="1.5"/>
          <path d="M9 3.5V8M19 3.5V8" stroke="#7F77DD" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M9 18L12.5 21.5L19 15" stroke="#7F77DD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <h2 className="text-base font-semibold text-gray-900 mb-1.5">No habits yet</h2>
      <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
        Add your first habit above to start tracking daily progress and building streaks.
      </p>
      <div className="mt-6 flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 border border-gray-100">
        <span className="text-brand-400 text-xs font-semibold">↑</span>
        <span className="text-xs text-gray-400">Type a habit name and press Add</span>
      </div>
    </div>
  );
}
