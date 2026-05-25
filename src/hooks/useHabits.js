import { useLocalStorage } from "./useLocalStorage";
import { formatDateKey } from "../utils/dateUtils";

const STORAGE_KEY = "habit-tracker-v1";

const initialState = {
  habits: [],
};

export function useHabits() {
  const [state, setState] = useLocalStorage(STORAGE_KEY, initialState);

  const habits = state.habits || [];

  // Add a new habit
  function addHabit(name) {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newHabit = {
      id: crypto.randomUUID(),
      name: trimmed,
      completions: [], // array of "yyyy-MM-dd" strings
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      habits: [...(prev.habits || []), newHabit],
    }));
  }

  // Rename a habit
  function renameHabit(id, newName) {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === id ? { ...h, name: trimmed } : h
      ),
    }));
  }

  // Delete a habit
  function deleteHabit(id) {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
    }));
  }

  // Toggle a day's completion for a habit
  function toggleCompletion(habitId, date) {
    const key = formatDateKey(date);
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const completions = h.completions || [];
        const isChecked = completions.includes(key);
        return {
          ...h,
          completions: isChecked
            ? completions.filter((d) => d !== key)
            : [...completions, key],
        };
      }),
    }));
  }

  // Check if a habit is completed on a given date
  function isCompleted(habitId, date) {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return false;
    return (habit.completions || []).includes(formatDateKey(date));
  }

  return {
    habits,
    addHabit,
    renameHabit,
    deleteHabit,
    toggleCompletion,
    isCompleted,
  };
}
