# Habit Tracker

A modern, single-page habit tracker built with React + Vite + Tailwind CSS.

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone or unzip the project
cd habit-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Deploy

**Vercel (recommended):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Drag the `dist/` folder to Netlify Drop
```

**GitHub Pages:**
```bash
npm install -D gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

## Tech Stack

- **React 18** — UI components
- **Vite 5** — build tool & dev server
- **Tailwind CSS 3** — utility-first styling
- **date-fns** — date manipulation
- **localStorage** — persistence (no backend)

## Project Structure

```
src/
├── components/
│   ├── Header.jsx        # Navigation + week controls
│   ├── AddHabitForm.jsx  # Input to add habits
│   ├── WeekGrid.jsx      # Full weekly grid layout
│   ├── HabitRow.jsx      # Single habit row with cells
│   ├── HabitCell.jsx     # Individual toggle cell
│   ├── StatsBar.jsx      # Weekly completion stats
│   └── EmptyState.jsx    # Empty state when no habits
├── hooks/
│   ├── useHabits.js      # All habit state + actions
│   └── useLocalStorage.js # Generic localStorage hook
├── utils/
│   ├── dateUtils.js      # date-fns wrappers
│   └── streakUtils.js    # Streak calculation logic
├── App.jsx               # Root component
├── main.jsx              # Entry point
└── index.css             # Tailwind + global styles
```
