import { useState, useRef, useEffect } from "react";
import HabitCell from "./HabitCell";
import { calculateStreak, getStreakEmoji } from "../utils/streakUtils";
import { formatDayLabel, formatDateKey } from "../utils/dateUtils";

export default function HabitRow({ habit, weekDays, isCompleted, onToggle, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(habit.name);
  const [showConfirm, setShowConfirm] = useState(false);
  const inputRef = useRef(null);

  const streak = calculateStreak(habit.completions || []);
  const emoji = getStreakEmoji(streak);

  useEffect(() => {
    if (editing && inputRef.current) { inputRef.current.focus(); inputRef.current.select(); }
  }, [editing]);

  function submitRename() {
    if (editValue.trim()) onRename(editValue.trim());
    else setEditValue(habit.name);
    setEditing(false);
  }

  return (
    <div className="habit-row animate-row-in group">
      {/* Name */}
      <div className="w-24 sm:w-36 shrink-0">
        {editing ? (
          <input ref={inputRef} type="text" value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={submitRename}
            onKeyDown={(e) => { if (e.key === "Enter") submitRename(); if (e.key === "Escape") { setEditValue(habit.name); setEditing(false); }}}
            maxLength={60}
            className="w-full text-xs bg-brand-50 border border-brand-200 rounded-lg px-2 py-1 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        ) : (
          <button onClick={() => setEditing(true)}
            className="text-left w-full text-xs sm:text-sm text-gray-700 hover:text-gray-900 truncate focus:outline-none focus:underline"
            title={`Click to rename: ${habit.name}`}>
            {habit.name}
          </button>
        )}
      </div>

      {/* Cells */}
      <div className="flex-1 grid grid-cols-7 gap-1">
        {weekDays.map((day) => (
          <HabitCell key={formatDateKey(day)} date={day}
            checked={isCompleted(day)} onToggle={() => onToggle(day)}
            habitName={habit.name} dayLabel={formatDayLabel(day)} />
        ))}
      </div>

      {/* Streak */}
      <div className="w-14 sm:w-16 shrink-0 flex justify-end">
        {streak > 0 ? (
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            streak >= 7 ? "bg-orange-50 text-orange-600" : "bg-brand-50 text-brand-600"
          }`} aria-label={`Streak: ${streak} days`}>
            {streak}{emoji && <span aria-hidden="true">{emoji}</span>}
          </span>
        ) : (
          <span className="text-xs text-gray-300 font-medium" aria-label="No streak">—</span>
        )}
      </div>

      {/* Delete */}
      <div className="w-7 shrink-0">
        {showConfirm ? (
          <div className="flex gap-1">
            <button onClick={() => onDelete()}
              className="text-[10px] px-1.5 py-0.5 rounded bg-red-100 text-red-600 hover:bg-red-200 font-medium focus:outline-none" aria-label="Confirm delete">
              Yes
            </button>
            <button onClick={() => setShowConfirm(false)}
              className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 hover:bg-gray-200 font-medium focus:outline-none" aria-label="Cancel delete">
              No
            </button>
          </div>
        ) : (
          <button onClick={() => setShowConfirm(true)}
            className="delete-btn opacity-0 w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-400 hover:bg-red-50 transition-all focus:outline-none focus:opacity-100 focus:ring-2 focus:ring-red-200"
            aria-label={`Delete ${habit.name}`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 2L10 10M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
