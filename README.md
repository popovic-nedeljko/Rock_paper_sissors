# RPS Arcade

🔗 **Live demo:** [rps-arc.netlify.app](https://rps-arc.netlify.app/)

A neon-styled Rock · Paper · Scissors game built with React and Vite. Pick your weapon, battle the CPU across three difficulty-aware AI behaviors, and race to the win target across best-of-3/5/10 matches — all wrapped in an animated, fully responsive arcade UI.

## Features

- **Landing page** with animated background orbs, a scrolling ticker, and game mode cards (vs CPU is playable; Tournament and 1v1 Online are "coming soon" placeholders).
- **vs CPU game mode**
  - Choose **Standard** or **Hard** difficulty — Hard mode tracks your last 3 moves and counters your most frequent pick 70% of the time.
  - Choose a target score of **3, 5, or 10** wins.
  - Live score rail, round-by-round streak dots, and a victory/defeat overlay with a "Play Again" option.
  - Keyboard shortcuts: press `1` / `2` / `3` to play rock / paper / scissors.
- **Login/Sign up modal** (UI only, no backend) accessible from the landing page nav.
- **Fully responsive** layout — mobile-first design tested from 320px phones up to 1920px+ ultra-wide screens, including a hamburger nav for small screens.

## Tech stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- SCSS Modules (`*.module.scss`) for component-scoped styling
- [ESLint](https://eslint.org/) for linting

## Getting started

```bash
# install dependencies
npm install

# start the dev server (with HMR)
npm run dev

# lint the project
npm run lint

# build for production
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── LandingPage/   # marketing/landing screen, game mode selection, nav, login modal trigger
│   ├── LoginModal/     # login / sign up modal (UI only)
│   ├── RPSArcade/      # main game screen — composes everything below
│   ├── Header/         # in-game header: back button + wins/draws/losses
│   ├── ScoreRail/       # live score bar between you and the CPU
│   ├── Arena/           # the two "fighter" displays + VS indicator
│   ├── WeaponCards/     # rock / paper / scissors move picker
│   ├── StreakDots/      # round-by-round win/lose/draw indicator dots
│   ├── ControlDeck/     # difficulty + target score selectors, reset button
│   ├── GameOver/        # victory/defeat overlay
│   └── Footer/          # rules reminder (rock beats scissors, etc.)
├── hooks/
│   └── useRPSGame.js    # game state machine (reducer) + CPU move logic glue
├── constants/
│   └── game.js          # moves, emoji, tips, and the CPU move-picking algorithm
└── styles/
    └── global.scss      # CSS reset, custom properties, shared keyframes
```

## How the game works

`useRPSGame` drives the game with a `useReducer` state machine with four phases: `idle → revealing → revealed → done`. Each round:

1. You pick a move → phase becomes `revealing` (CPU "thinks" for 600ms).
2. The CPU's move is revealed and compared against yours using the `BEATS` lookup table (`constants/game.js`).
3. Scores and the round streak update; if either side reaches the target score, the phase becomes `done` and the `GameOver` overlay appears.

Resetting, changing difficulty, or changing the target score all start a fresh match while preserving your lifetime wins/draws/losses tally.
