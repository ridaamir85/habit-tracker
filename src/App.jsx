import { useState } from "react";
import Header from "./components/Header";
import AddHabitForm from "./components/AddHabitForm";
import WeekGrid from "./components/WeekGrid";
import EmptyState from "./components/EmptyState";
import StatsBar from "./components/StatsBar";
import { useHabits } from "./hooks/useHabits";
import { getWeekDays, getNextWeek, getPrevWeek, formatMonthYear } from "./utils/dateUtils";

export default function App() {
  const [weekDate, setWeekDate] = useState(new Date());
  const { habits, addHabit, renameHabit, deleteHabit, toggleCompletion, isCompleted } = useHabits();
  const weekDays = getWeekDays(weekDate);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header weekDate={weekDate}
        onPrevWeek={() => setWeekDate(getPrevWeek(weekDate))}
        onNextWeek={() => setWeekDate(getNextWeek(weekDate))}
        onThisWeek={() => setWeekDate(new Date())} />

      <main className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
        {/* Title */}
        <div className="mb-5">
          <h1 className="text-xl font-semibold text-gray-900">{formatMonthYear(weekDate)}</h1>
          <p className="text-xs text-gray-400 mt-0.5">Click any cell to mark done · Click a habit name to rename</p>
        </div>

        {/* Add Form */}
        <div className="mb-5">
          <AddHabitForm onAdd={addHabit} />
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          {habits.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <WeekGrid habits={habits} weekDays={weekDays}
                isCompleted={isCompleted} onToggle={toggleCompletion}
                onRename={renameHabit} onDelete={deleteHabit} />
              <StatsBar habits={habits} weekDays={weekDays} />
            </>
          )}
        </div>

        <p className="text-center text-[10px] text-gray-300 mt-6 uppercase tracking-widest">
          Saved locally in your browser
        </p>
      </main>
    </div>
  );
}
