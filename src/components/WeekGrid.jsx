import HabitRow from "./HabitRow";
import { formatDayLabel, formatDayNum, isTodayDate } from "../utils/dateUtils";

export default function WeekGrid({ habits, weekDays, isCompleted, onToggle, onRename, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[480px]">
        {/* Day Headers */}
        <div className="flex items-end gap-2 sm:gap-3 px-4 pb-3 pt-4 border-b border-gray-100 bg-gray-50">
          <div className="w-24 sm:w-36 shrink-0" aria-hidden="true" />
          <div className="flex-1 grid grid-cols-7 gap-1">
            {weekDays.map((day) => {
              const today = isTodayDate(day);
              return (
                <div key={day.toISOString()} className="flex flex-col items-center gap-1">
                  <span className={`text-[10px] font-medium uppercase tracking-wider ${today ? "text-brand-400" : "text-gray-400"}`}>
                    {formatDayLabel(day)}
                  </span>
                  <span className={`text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full ${
                    today ? "bg-brand-400 text-white" : "text-gray-500"
                  }`}>
                    {formatDayNum(day)}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="w-14 sm:w-16 shrink-0 text-right">
            <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">Streak</span>
          </div>
          <div className="w-7 shrink-0" aria-hidden="true" />
        </div>

        {/* Rows */}
        <div>
          {habits.map((habit) => (
            <HabitRow key={habit.id} habit={habit} weekDays={weekDays}
              isCompleted={(day) => isCompleted(habit.id, day)}
              onToggle={(day) => onToggle(habit.id, day)}
              onRename={(name) => onRename(habit.id, name)}
              onDelete={() => onDelete(habit.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
