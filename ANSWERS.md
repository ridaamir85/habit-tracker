# ANSWERS.md

## 1. How to Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). No environment variables, no backend, no setup beyond `npm install`.

For production: `npm run build` — outputs to `dist/`. Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.

---

## 2. Stack & Design Choices

**Stack:** React + Vite + Tailwind CSS + date-fns.

React was chosen because the UI has several pieces of state that need to stay in sync: the current week date, which habits exist, and which cells are checked. Managing that reactively with hooks (useHabits, useLocalStorage) is cleaner than manually syncing DOM updates. Vite gives near-instant HMR. Tailwind removes the overhead of naming CSS classes for every small utility. date-fns is tree-shakeable and handles week boundaries and streak logic reliably without pulling in a heavy library.

**Visual decision 1 — Dark background with a single lime-green accent (`#c8f135`).**
Habit tracking happens in contexts where you're scanning quickly — morning routine check-ins, end-of-day reviews. A dark base reduces eye strain and makes the checked cells (bright lime) immediately pop as "done." A second color would compete. One accent color means one clear signal: checked = green, unchecked = quiet. This applies to every checked cell and the streak counter throughout the app.

**Visual decision 2 — Habit name as an inline-edit button rather than a separate edit modal.**
Most trackers hide the rename action behind a kebab menu or a settings panel. Instead, clicking the habit name directly activates an inline text input in-place. This removes a step and matches the mental model of "I see the name, I click it, I change it." The tradeoff is discoverability — users may not guess it's clickable. The hover underline and the hint text below the title ("Click a habit name to rename") address this.

---

## 3. Responsive & Accessibility

**Responsive behavior:**
On a 360px phone, the grid columns compress to their minimum viable tap target (~40px square). The habit name column shrinks to 112px and truncates with an ellipsis. The grid gets `overflow-x: auto` so if someone has 7+ days it scrolls horizontally rather than wrapping. The streak badge collapses its label on small screens. On a 1440px desktop, the layout breathes: columns are wider, spacing is generous, and the hover states (habit actions appearing on row hover) are accessible via mouse.

**Accessibility handled:**
- Every `HabitCell` is a `role="checkbox"` with `aria-checked` and a descriptive `aria-label` including habit name, day, and whether it's today or disabled.
- All interactive elements have visible `:focus` states using `focus:ring-2 focus:ring-accent/50`.
- The week navigation buttons have `aria-label` attributes.
- Color contrast: the lime accent on the dark background exceeds WCAG AA for large text and is close for small text. Checked cell (lime bg, dark text) comfortably passes AA.
- Keyboard navigation: Tab moves through all buttons and cells. Enter/Space toggles cells. Escape cancels inline rename.

**Accessibility knowingly skipped:**
Live region announcements (`aria-live`) for when a cell is toggled or a habit is added. With more time, I'd add `aria-live="polite"` to a visually-hidden status element that announces "Exercise marked done for Monday" so screen reader users get feedback without needing to navigate back to the cell. I skipped it because it requires careful wording to avoid being noisy, and getting it wrong is worse than omitting it.

---

## 4. AI Usage

I used Claude (claude.ai) during this assessment in the following ways:

1. **Streak calculation logic** — asked Claude to reason through edge cases: what happens if today is unchecked, should the streak count up to yesterday instead? Claude suggested the "count backwards from yesterday if today is unchecked" approach. I kept this logic but rewrote the implementation to use a simple while-loop rather than the array-reduce approach it proposed, because the while-loop reads more clearly when adding a debugger breakpoint.

2. **date-fns API for week boundaries** — asked which date-fns functions to use for `startOfWeek` with a Monday start. Claude gave the `{ weekStartsOn: 1 }` option. I used this directly.

3. **Tailwind dark theme palette** — asked for suggestions on a dark color scheme that avoids the clichéd purple gradient. Claude suggested several directions; I chose the ink/paper naming convention and the lime accent myself, but Claude's suggestion of naming colors semantically (ink, paper, accent) rather than by hue (gray-900, green-400) influenced the final `tailwind.config.js`.

**What I changed:** For point 1, the AI returned a version that used `completions.sort().reverse()` to find the most recent date before counting backwards. I changed it to a direct while-loop starting from today because sorting a potentially large completions array every render is unnecessary — we only need to walk backwards from today until we find a gap.

---

## 5. Honest Gap

The weakest part of my submission is the mobile empty state and the visual polish on very small screens (320–360px).

The empty state illustration is simple SVG — functional but not memorable. On the narrowest phones, the decorative dots and spacing feel slightly off. With another day, I would:

1. Replace the SVG placeholder with a small animated illustration — something like a simple CSS-animated checkmark drawing itself — that communicates the "build a habit" metaphor more viscerally.
2. Run through the layout at 320px specifically and tighten the grid column minimum widths so nothing clips.
3. Add a subtle confetti burst (pure CSS) when a user completes all habits for the day — the moment of completion is currently underwhelming, and that's exactly the moment that should feel satisfying.
