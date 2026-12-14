---
title: KeyCraft Arena
emoji: ⌨️
colorFrom: blue
colorTo: indigo
sdk: static
app_file: dist/index.html
pinned: false
---

# KeyCraft Arena

[![CI](https://github.com/vipin-dev3/KeyCraft-Arena/actions/workflows/ci.yml/badge.svg)](https://github.com/vipin-dev3/KeyCraft-Arena/actions/workflows/ci.yml)
[![Hugging Face Space](https://img.shields.io/badge/🤗%20Hugging%20Face-Space-blue)](https://huggingface.co/spaces/vipin-dev7/KeyCraft-Arena)
[![Live App](https://img.shields.io/badge/Live%20Demo-Vercel-black)](https://key-craft-arena.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**A multi-tier adaptive typing web application and Progressive Web App (PWA) for Kids, Intermediate typists, and Pro developers — 100% client-side with zero backend latency.**

Traditional typing sites force beginners, students, and software engineers into the same rigid interface. **KeyCraft Arena** dynamically adapts its visual theme, input mechanics, audio acoustics, and telemetry across three skill tiers while keeping every profile, score, and keystroke strictly private in browser `localStorage`.

**Live Deployments:** [Vercel Production](https://key-craft-arena.vercel.app/) · [Hugging Face Space](https://huggingface.co/spaces/vipin-dev7/KeyCraft-Arena)

---

## Visual Preview

| Branded Splash & Loading | Tier Selector Homepage |
| :---: | :---: |
| ![Loading Screen](docs/screenshots/00-loading-screen.png) | ![Homepage](docs/screenshots/01-homepage.png) |

| Kids Discovery Mode | Intermediate Arcade & Ghost Racer |
| :---: | :---: |
| ![Kids Mode](docs/screenshots/02-kids-mode.png) | ![Intermediate Mode](docs/screenshots/03-intermediate-mode.png) |

| Pro Developer Code Syntax | Isolated Telemetry Dashboard |
| :---: | :---: |
| ![Pro Code Mode](docs/screenshots/04-pro-code-mode.png) | ![Statistics Dashboard](docs/screenshots/05-dashboard.png) |

> Screenshots are generated directly from the built `dist/` bundle via `npm run screenshots` ([generate-screenshots.mjs](docs/generate-screenshots.mjs)).

---

## How It Works

### Architecture Diagram

```mermaid
flowchart TD
    Entry["main.jsx (ErrorBoundary + Service Worker)"] --> App["App.jsx (LoadingScreen, Theme & History Orchestrator)"]
    App --> Home["HomePage & RegistrationLayout"]
    App --> Kids["KidsMode (Word Builder + 5 Minigames)"]
    App --> Med["MediumMode (Timed Sprints + Ghost Racer)"]
    App --> Pro["HardMode (Code Syntax + Symbols + Sudden Death)"]

    Kids --> UI["VirtualKeyboard / StickerAlbumModal"]
    Med --> Telemetry["TelemetryDashboard / GhostRacerTrack / LocalDuelModal"]
    Pro --> Telemetry

    Kids & Med & Pro --> Storage["storage.js (Section Metrics, Mistake Accounting, Streaks)"]
    Kids & Med & Pro --> Auth["userAuth.js (Multi-Profile + Guest Isolation)"]
    Kids & Med & Pro --> Sound["soundEngine.js (Web Audio Switches + Web Speech API)"]

    Storage & Auth --> LS[("Browser localStorage")]
    Sound --> BrowserAudio[("Web Audio & Speech APIs")]
```

### Core Execution Flow

1. **Instant Boot & Splash:** `index.html` renders a zero-dependency splash inside `#root` immediately, handing off smoothly via Framer Motion `AnimatePresence` once React hydrates `LoadingScreen`.
2. **Profile & Mode Routing:** `App.jsx` coordinates multi-profile authentication (`userAuth.js`) or instant 1-click guest sessions (`SectionEntryModal.jsx`), syncing browser Back/Forward history across tiers and modals.
3. **Mistake-Preserving Telemetry:** Both `MediumMode` and `HardMode` account for every attempted keystroke (`totalAttemptsRef`) and mistake (`totalMistakesRef`) independently of cursor position, ensuring accuracy scores reflect real typos even when corrected with `Backspace`.
4. **Section-Isolated Persistence:** `storage.js` scopes stats, high scores, 7-day streaks, collectible stickers, and unlockable badges per user ID and clamps unrealistic `< 3s` burst glitches before persisting to `localStorage`.

---

## Key Features

- **Kids Discovery (Easy):** Fill-in-the-blank Word Builder across 6 progressive islands, toggleable learning hints & finger-zone hand guides, 24 collectible stickers with an interactive placement canvas, and 5 educational minigames (A–Z Alphabets, Listen & Type Spelling Bee, Counting Items, Times Tables 1–12, Picture Math).
- **Intermediate (Medium):** `15s` / `30s` / `60s` / `120s` / untimed sprints, live **Ghost Racer** (`10–100 WPM`), cadence metronome, Top 200 words, Quotes, Punctuation drills, and instant Weak-Key Drills.
- **Pro Developer (Hard):** Code syntax typing (TypeScript, Python, Rust, Go, SQL, Shell), Developer Symbols & Brackets (`{} [] () => ?. ??`), 4 IDE themes (VS Code, Matrix Phosphor, Dracula, Paperwhite), 3 caret styles, **Strict 98% Accuracy Gate**, **Zen Mode**, **Sudden Death**, and keystroke latency telemetry.
- **Cross-Cutting Tools:** Procedural mechanical switch synthesis (`Web Audio API`), **QWERTY / Dvorak / Colemak** keyboard layouts with error heatmap overlay, **Local 2-Player Duel**, **Custom Text Sandbox**, **Printable Milestone Certificates**, **CSV Telemetry Export**, and **Multilingual Mode** (`en`, `es`, `fr`, `de`).

---

## Quick Start (< 60 Seconds)

**Prerequisites:** Node.js `>= 22.12.0` and npm `>= 10`.

```bash
# 1. Clone and enter the repository
git clone https://github.com/vipin-dev3/KeyCraft-Arena.git
cd KeyCraft-Arena

# 2. Install exact locked dependencies
npm ci

# 3. Start the local dev server
npm run dev
```

Open the URL printed by Vite (default `http://localhost:5173/`). No `.env` file or API keys are required (see [`.env.example`](.env.example)).

### Command & Script Reference

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server with Hot Module Replacement |
| `npm run build` | Bundle optimized production assets into `dist/` |
| `npm run preview` | Serve the production `dist/` build locally on port `4173` |
| `npm run lint` | Run `oxlint --deny-warnings` across source and test files |
| `npm test` | Run the Vitest unit & component test suite once |
| `npm run test:coverage` | Run Vitest with V8 coverage report (`coverage/`) |
| `npm run screenshots` | Regenerate UI screenshots in `docs/screenshots/` from `vite preview` |

### Environment & Deployment Reference

| Target | Config File | Notes |
| :--- | :--- | :--- |
| **Vercel** | [`vercel.json`](vercel.json) | SPA rewrite `/(.*) -> /index.html`, immutable `/assets/` cache headers |
| **Render** | [`render.yaml`](render.yaml) | Static web service (`npm run build`, publish `./dist`) |
| **Hugging Face Spaces** | [`sync_to_hf.yml`](.github/workflows/sync_to_hf.yml) | Builds `dist/` in GitHub Actions and syncs using `HF_TOKEN` secret |
| **Runtime Env Vars** | [`.env.example`](.env.example) | None required; all user data stays local in `localStorage` |

---

## Tech Stack & Dependencies

Runtime and tooling versions are pinned in [`package.json`](package.json):

| Package | Version | Why It Was Chosen |
| :--- | :--- | :--- |
| `react` / `react-dom` | `19.3.1` | Declarative UI architecture across isolated skill tiers and modals |
| `framer-motion` | `14.14.0` | Smooth `AnimatePresence` screen fades, spring tiles, and Kids reward animations |
| `lucide-react` | `1.72.0` | Crisp, consistent iconography without heavy icon font payloads |
| `canvas-confetti` | `1.9.4` | Lightweight celebratory feedback for Kids word completions and 2P duels |
| `clsx` / `tailwind-merge` | `2.1.1` / `3.7.0` | Clean conditional class composition for dynamic per-mode themes |
| `tailwindcss` | `3.4.19` | Utility-first styling with custom `kids`, `studio`, and `focus` design tokens |
| `vite` | `8.3.8` | Sub-second HMR dev server and optimized Rollup/Rolldown production bundling |
| `oxlint` | `1.93.0` | Ultra-fast Rust static linter enforcing zero warnings in CI (`--deny-warnings`) |
| `vitest` + `@testing-library/react` | `5.1.2` / `16.3.3` | Fast DOM-isolated unit/component testing and V8 code coverage reporting |

---

## Project Structure

```text
KeyCraft-Arena/
├── .github/
│   ├── ISSUE_TEMPLATE/          # Structured bug report & feature request forms
│   ├── workflows/
│   │   ├── ci.yml               # Cross-platform matrix (Ubuntu/macOS/Windows, Node 22/24) + audit
│   │   ├── release.yml          # Tag-triggered dist archive & GitHub Release automation
│   │   └── sync_to_hf.yml       # Auto-build & deploy to Hugging Face Static Space
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml           # Weekly npm and GitHub Actions dependency updates
├── docs/
│   ├── screenshots/             # Real UI captures used in README
│   └── generate-screenshots.mjs # Reproducible headless Chromium CDP screenshot script
├── public/
│   ├── logo.jpg                 # Appa & Aang brand icon & favicon
│   ├── manifest.json            # PWA install manifest
│   └── sw.js                    # Offline-first PWA service worker
├── src/
│   ├── __tests__/               # Vitest unit, telemetry, typing accuracy & UI tests
│   ├── assets/logo.jpg          # Bundled logo asset
│   ├── components/
│   │   ├── auth/RegistrationLayout.jsx
│   │   ├── common/LoadingScreen.jsx
│   │   ├── home/HomePage.jsx
│   │   ├── keyboard/            # VirtualKeyboard.jsx & layouts.js (QWERTY/Dvorak/Colemak)
│   │   ├── kids/                # StickerAlbumModal.jsx & 5 minigames in games/
│   │   ├── modals/              # AuthProfile, Certificate, CustomSandbox, LocalDuel, Stats, Trophy
│   │   ├── modes/               # KidsMode.jsx, MediumMode.jsx, HardMode.jsx
│   │   ├── profile/             # KidsDashboardView.jsx, StatisticsReport.jsx
│   │   ├── race/GhostRacerTrack.jsx
│   │   ├── telemetry/           # TelemetryDashboard.jsx, WeakKeyDrillModal.jsx
│   │   └── Navbar.jsx
│   ├── data/                    # kidsLearningContent.js, multilingualContent.js, typingContent.js
│   ├── utils/                   # soundEngine.js, storage.js, userAuth.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .editorconfig
├── .env.example
├── .oxlintrc.json
├── .pre-commit-config.yaml
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── index.html                   # Instant pre-React splash screen & PWA metadata
├── package.json
├── render.yaml
├── tailwind.config.js
├── vercel.json
├── vite.config.js
└── vitest.config.js
```

---

## Roadmap

- Expand test coverage across secondary minigames (`AlphabetGame`, `SpellingBeeGame`) and `AuthProfileModal`.
- Add optional JSON profile export/import for backing up progress across devices without adding a backend.
- Add Dvorak/Colemak interactive hand-zone overlays matching key positions automatically.

---

## Contributing & Security

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request and follow [SECURITY.md](SECURITY.md) for responsible disclosure.

## License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for full details.
