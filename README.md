# KeyCraft Arena ⌨️

**KeyCraft Arena** is a responsive, multi-tier typing web application built with React, Vite, Tailwind CSS, and Framer Motion. It dynamically adapts its gameplay mechanics, visual theme, and audio-visual feedback across three distinct skill tiers: **Kids (Easy)**, **Youth/Intermediate (Medium)**, and **Adults (Hard)**.

---

## 🎮 Game Modes & Core Mechanics

### 1. Kids Mode (Easy — Playful Discovery & Fill-in-the-Blanks)
- **Visual Theme:** Warm, bright editorial storybook palette (soft cream canvas `#FFFDF5`, sky blue, coral, and sunshine yellow accents) with large rounded typography.
- **Gameplay Mechanic:** Fill-in-the-blank word builder displaying visual category icons and sentence clues (e.g., *"The _ _ T sat on the mat"* with missing letters highlighted).
- **Interactive Helpers:**
  - On-screen visual keyboard with color-coded finger zones (pinkies, ring, middle, index, thumbs) highlighting the exact next key to press.
  - Optional **"Listen"** speech button powered by Browser Web Speech API (`window.speechSynthesis`) to pronounce words aloud for early readers.
- **Animated Feedback:** Every completed word triggers a Framer Motion spring celebration, advancing the hot-air balloon altitude and stepping stones across islands. Zero countdown timer pressure.

### 2. Medium Mode (Youth / Intermediate — Arcade Flow & Combo Builder)
- **Visual Theme:** Crisp, energetic modern studio palette (warm off-white background `#F8FAFC`, electric cobalt blue and emerald accents).
- **Gameplay Mechanic:** Timed 60-second sentence and punctuation sprints with a live **Combo Streak Multiplier** (`1x`, `2x`, `4x`).
- **Interactive Features:**
  - Consecutive clean words charge an animated momentum energy bar into Overdrive.
  - Making a typo resets the multiplier with a subtle screen shake and tactical audio thud.
  - Live HUD displaying WPM, Accuracy %, Current Streak, and Time Remaining.

### 3. Hard Mode (Adults — Precision Telemetry & Pro Challenges)
- **Visual Theme:** High-contrast minimalist editorial mode (ultra-clean light/dark switchable focus mode with zero visual clutter, monospace typography, and smooth caret gliding).
- **Gameplay Sub-Modes:**
  - **Timed Tests:** 15s, 30s, or 60s sprints.
  - **Word Count:** 25, 50, or 100 word passages.
  - **Code Syntax Mode:** Practice typing real JavaScript and Python snippets with brackets `{}`, `[]`, `()`, semicolons `;`, indents, and camelCase.
  - **Sudden Death / Hardcore Toggle:** Disables Backspace and ends the run immediately on the very first typo.
- **Post-Game Telemetry Dashboard:** Displays Net WPM, Raw WPM, Accuracy %, Consistency %, Problematic Keys breakdown heatmap, and an interactive WPM-over-time SVG line chart.

---

## 🛠️ Cross-Platform Features
- **Custom Text Sandbox Modal:** Allows users, parents, or teachers to paste custom vocabulary lists, spelling words, or paragraphs to instantly generate a playable session in any difficulty tier.
- **Trophy & Badge Drawer:** Unlockable milestones stored in `localStorage` (*First Keystrokes*, *Storybook Hero*, *50+ WPM Club*, *Momentum Maker*, *Century Speedster*, *Syntax Samurai*, *Iron Nerve*).
- **Web Audio Sound Engine:** Procedural mechanical switch clicks, combo chords, error thuds, and fanfare generated via the Web Audio API without external audio file dependencies.
- **Human-Centric UI:** Strictly avoids generic AI symbols (no sparkles, robots, or rockets in UI headings) and hollow marketing copy; uses crisp Lucide React icons.

---

## 📁 Directory Architecture

```
src/
├── components/
│   ├── keyboard/
│   │   └── VirtualKeyboard.jsx       # Interactive visual keyboard with finger zones
│   ├── modals/
│   │   ├── CustomSandboxModal.jsx    # Custom vocabulary & paragraph injector
│   │   └── TrophyDrawer.jsx          # Unlockable badges & career records
│   ├── modes/
│   │   ├── KidsMode.jsx              # Storybook fill-in-the-blank discovery mode
│   │   ├── MediumMode.jsx            # Arcade 60s sprint with combo multiplier
│   │   └── HardMode.jsx              # Monospace code syntax & precision mode
│   ├── telemetry/
│   │   └── TelemetryDashboard.jsx    # WPM line chart, error heatmap & stats
│   └── Navbar.jsx                    # Mode switcher, sound toggle & dark mode
├── data/
│   └── typingContent.js              # Decoupled word banks, sentences & code
├── utils/
│   ├── soundEngine.js                # Procedural Web Audio API & Web Speech engine
│   └── storage.js                    # LocalStorage persistence & telemetry stats
├── App.jsx                           # Dynamic theme orchestrator
├── index.css                         # Tailwind directives & caret animations
└── main.jsx                          # React application entry point
```

---

## 🚀 Local Installation & Quick Start

Ensure you have **Node.js (v18+)** installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## ⌨️ Keyboard Shortcuts
- `Tab`: Reset or restart current sprint.
- `Tab` + `Enter`: Instant replay from the Telemetry Dashboard.
- `Esc`: Cancel or reset hard mode test.
