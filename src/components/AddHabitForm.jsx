import { useState } from "react";

export default function AddHabitForm({ onAdd }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2" aria-label="Add new habit">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a new habit…"
        maxLength={60}
        aria-label="New habit name"
        className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-200 transition-all"
      />
      <button type="submit" disabled={!value.trim()} aria-label="Add habit"
        className="px-5 py-2.5 rounded-xl bg-brand-400 text-white text-sm font-medium hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-brand-200 shrink-0">
        Add
      </button>
    </form>
  );
}
