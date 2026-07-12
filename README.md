# PillNotify

A medication reminder app designed for elderly users and their caregivers. Phone-style UI with large tap targets, voice-friendly flows, and safety features built around a simple idea: the medicine list powers everything else — reminders, refill tracking, caregiver visibility, and AI insights.

## Features

- **Daily medicine schedule** — grouped by Morning / Afternoon / Evening / Bedtime, with an adherence ring showing today's progress
- **One-tap dose logging** — mark taken, auto-decrement stock, low-stock visibility
- **Persistent & offline** — medicines are stored in `localStorage`; taken flags reset automatically each day
- **Caregiver dashboard** — a second role with visibility into the patient's day
- **Safety suite** — fall alert flow with SOS + GPS contact simulation
- **AI screens** — report analysis, drug-interaction checks, assistant chat, and a body-map visualization (prototype flows)
- **Accessibility** — large-text mode, dark mode, high-contrast friendly

## Tech Stack

React 18 + Vite, `lucide-react` icons. No backend — all state is local. Zero configuration needed.

## Run

```bash
npm install
npm run dev      # → http://localhost:5173
npm run build    # production build in dist/
```

## Project Structure

```
src/
├── App.jsx                 # Screen router + top-level handlers
├── context/AppContext.jsx  # Role, navigation, theme, toasts
├── hooks/useMeds.js        # Medicine state + localStorage persistence
├── data.js                 # Time chips & formatting helpers
└── components/
    ├── screens/            # 15 screens (Home, AddMed, Safety, AI, ...)
    └── ...                 # BottomNav, Icon, Toast, TopBar, Sparkline
```

## Prototype

`prototype/pillnotify-prototype.html` is the original single-file design prototype this app grew from — kept for reference.

## Roadmap

- Real push/local notifications for dose times
- Adherence history & streaks
- Optional cloud sync for multi-device caregiver access

## License

MIT — see [LICENSE](LICENSE).
