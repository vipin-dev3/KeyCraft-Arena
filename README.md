# KeyCraft Arena ⌨️

**KeyCraft Arena** is a responsive, multi-tier typing web application built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. It dynamically adapts its gameplay mechanics, visual theme, and audio-visual feedback across three distinct skill tiers: **Kids (Easy)**, **Youth/Intermediate (Medium)**, and **Adults (Hard)**.

---

## 🎮 Game Modes & Core Mechanics

### 1. Kids Mode (Easy — Playful Discovery, Structured Levels & Sticker Album)
- **Visual Theme:** Warm, bright editorial storybook palette (soft cream canvas `#FFFDF5`, sky blue, coral, and sunshine yellow accents) with large rounded typography.
- **Structured Level Progression:**
  - **Level 1: Sunny Meadow** (3-letter CVC starter words like CAT, SUN, DOG, OWL, CAR, BUG)
  - **Level 2: Storybook Woods** (4-letter blends and friends like TREE, STAR, BOOK, MOON, FISH, BIRD, BOAT, LION, FROG, RAIN)
  - **Level 3: Toy & Nature Kingdom** (5-letter adventures like TRAIN, MUSIC, BEAR, PLANT, CLOUD)
  - **Level 4: Master Explorer** (6-letter challenges like CASTLE, FLOWER, MONKEY)
- **Collectible Sticker Album & Picture Scene Canvas:**
  - 24 collectible stickers across three categories:
    - **Animals:** Clever Kitten, Loyal Pup, Wise Owl, Golden Koi, Sky Songbird, Brave Lion, Lilypad Frog, Cozy Bear, Playful Monkey.
    - **Toys:** Steam Express Train, Speedy Roadster, Toy Sailboat, Magical Storybook, Melody Box, Toy Fortress Castle.
    - **Nature:** Warm Sunshine, Crescent Moon, Twinkle Star, Evergreen Oak, Spring Blossom, Fresh Leaf, Cotton Cloud, Raindrop, Spotted Ladybug.
  - Interactive **Sticker Scene Canvas**: Kids can stick, drag, rearrange, and create custom story scenes with their unlocked stickers.
- **Interactive Helpers:**
  - On-screen visual keyboard with color-coded finger zones highlighting the exact next key to press.
  - Optional **"Listen"** speech button powered by Browser Web Speech API (`window.speechSynthesis`).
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
- **Trophy & Badge Drawer:** Unlockable milestones stored in `localStorage` (*First Keystrokes*, *Storybook Hero*, *Sticker Collector*, *50+ WPM Club*, *Momentum Maker*, *Century Speedster*, *Syntax Samurai*, *Iron Nerve*).
- **Web Audio Sound Engine:** Procedural mechanical switch clicks, combo chords, error thuds, and fanfare generated via the Web Audio API without external audio file dependencies.
- **Human-Centric UI:** Strictly avoids generic AI symbols (no sparkles, robots, or rockets in UI headings) and hollow marketing copy; uses crisp Lucide React icons.

---

## 📁 Directory Architecture

```
src/
├── components/
│   ├── keyboard/
│   │   └── VirtualKeyboard.jsx       # Interactive visual keyboard with finger zones
│   ├── kids/
│   │   └── StickerAlbumModal.jsx     # Collectible sticker book & interactive canvas
│   ├── modals/
│   │   ├── CustomSandboxModal.jsx    # Custom vocabulary & paragraph injector
│   │   └── TrophyDrawer.jsx          # Unlockable badges & career records
│   ├── modes/
│   │   ├── KidsMode.jsx              # Storybook discovery with 4 levels & sticker rewards
│   │   ├── MediumMode.jsx            # Arcade 60s sprint with combo multiplier
│   │   └── HardMode.jsx              # Monospace code syntax & precision mode
│   ├── telemetry/
│   │   └── TelemetryDashboard.jsx    # WPM line chart, error heatmap & stats
│   └── Navbar.jsx                    # Mode switcher, sound toggle & dark mode
├── data/
│   └── typingContent.js              # Decoupled word banks, 4 levels, stickers, and code
├── utils/
│   ├── soundEngine.js                # Procedural Web Audio API & Web Speech engine
│   └── storage.js                    # LocalStorage persistence, stickers & telemetry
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
