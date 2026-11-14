# KeyCraft Arena ⌨️

**KeyCraft Arena** is a responsive, multi-tier typing web application built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. It dynamically adapts its gameplay mechanics, visual theme, and audio-visual feedback across three distinct skill tiers: **Kids (Easy)**, **Youth/Intermediate (Medium)**, and **Adults (Hard)**.

---

## 🚀 KeyCraft Arena v2.5 Features

### 👤 1. User Profiles & Multi-User Authentication
- **Registration & Sign-In:** Register new accounts with PINs or quick-switch between saved profiles.
- **Editable Player Identity:** Custom player name, member stats, and 8 custom avatars (*Clever Kitten, Loyal Pup, King Lion, Wise Owl, Speed Pilot, Syntax Ninja, Cosmic Ace, Rhythm Master*).
- **Decoupled Mode Themes:** Each user can independently customize their theme for each mode:
  - **Kids Discovery Themes:** *Storybook Sunshine*, *Spring Meadow*, *Coral Beach*, *Lavender Dream*.
  - **Medium Arcade Themes:** *Electric Cobalt*, *Neon Emerald*, *Amber Sunset*, *Cyber Slate*.
  - **Hard Pro Themes:** *Midnight Monolith*, *Matrix Terminal*, *Paperwhite Editorial*, *Nord Frost*.

### 🏎️ 2. Ghost Racer Duel Track (Medium & Hard Modes)
- **Live Pacer Race:** Race in real-time against a translucent Ghost Avatar calibrated to your personal best or target pace (e.g. 50, 70, 90, 110 WPM).
- **Lead Indicator:** Dynamic HUD displays whether you are leading or trailing the ghost pacer.

### 🎛️ 3. Procedural Mechanical Switch Audio Profiles
- Switch between 4 distinct keyboard acoustics powered by the **Web Audio API**:
  - **Modern Tactile:** Balanced responsive mechanical switch click.
  - **Cherry MX Blue:** Sharp, crisp, satisfying clicky snap.
  - **Gateron Brown / Thock:** Warm, deep acoustic thock with low resonance.
  - **Vintage Typewriter:** Heavy mechanical clack with authentic carriage return bell on `Enter`!

### 🗺️ 4. Keyboard Error Heatmap & Weak-Key Drill Generator
- **Live Keyboard Heatmap:** Overlay lifetime typo frequencies directly onto the virtual keyboard keys.
- **1-Click Drill Generator:** Automatically scans your worst keys (e.g., `Z`, `X`, `Q`, `;`) and constructs a targeted practice sprint to eliminate finger friction.

### 📜 5. Classroom & Milestone Certificate Generator
- **Official Certificate of Excellence:** Generates an official achievement certificate featuring student name, award title, WPM, accuracy, date, and security seal.
- **Print & Export:** Clean print preview styling for physical certificate printing (`window.print()`).
- **Telemetry CSV Export:** One-click download of complete typing session history and problematic key logs for teachers and parents.

### ⌨️ 6. Ergonomic Keyboard Layouts
- Switch between **QWERTY**, **Dvorak**, and **Colemak** matrix layouts on the visual keyboard with dedicated finger zone guidance.

### 🎨 7. Kids Mode with Collectible Stickers & Hints Mode
- **4 Progressive Islands:** Level 1 (3-Letter CVC), Level 2 (4-Letter Rhymes), Level 3 (5-Letter Toys), Level 4 (6-Letter Champions).
- **24 Collectible Stickers:** Animals, Toys, and Nature stickers to collect and place on the interactive **Picture Scene Canvas**.
- **Learning Hints Enable/Disable Mode:** Easily toggle between Guided Learning Mode (ghost letters, hint cards, animated hands guide) and Independent Challenge Mode.

---

## 📁 Directory Architecture

```
src/
├── components/
│   ├── keyboard/
│   │   ├── VirtualKeyboard.jsx       # Interactive keyboard with heatmap & layout switching
│   │   └── layouts.js                # QWERTY, Dvorak, Colemak layout matrices
│   ├── kids/
│   │   └── StickerAlbumModal.jsx     # Collectible sticker book & interactive canvas
│   ├── modals/
│   │   ├── AuthProfileModal.jsx      # Multi-user login, register & theme customizer
│   │   ├── CertificateModal.jsx      # Printable milestone certificate & CSV exporter
│   │   ├── CustomSandboxModal.jsx    # Custom vocabulary & paragraph injector
│   │   └── TrophyDrawer.jsx          # Unlockable badges & career records
│   ├── modes/
│   │   ├── KidsMode.jsx              # Storybook discovery with 4 levels & sticker rewards
│   │   ├── MediumMode.jsx            # Arcade 60s sprint with combo multiplier & Ghost Racer
│   │   └── HardMode.jsx              # Monospace code syntax, sudden death & Ghost Racer
│   ├── race/
│   │   └── GhostRacerTrack.jsx       # Real-time ghost pacer race track visualizer
│   ├── telemetry/
│   │   ├── TelemetryDashboard.jsx    # WPM line chart, error heatmap & stats
│   │   └── WeakKeyDrillModal.jsx     # 1-click targeted weak-key practice generator
│   └── Navbar.jsx                    # Mode switcher, user avatar, sound toggle & themes
├── data/
│   └── typingContent.js              # Decoupled word banks, 4 levels, stickers, and code
├── utils/
│   ├── soundEngine.js                # Procedural switch profiles, combo chords & speech
│   ├── storage.js                    # LocalStorage persistence, stickers & telemetry
│   └── userAuth.js                   # Multi-profile auth, accounts & decoupled themes
├── App.jsx                           # Dynamic theme orchestrator & mode renderer
├── index.css                         # Tailwind directives & caret animations
└── main.jsx                          # React entry point
```

---

## 🚀 Quick Start

Ensure you have **Node.js (v18+)** installed.

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open **`http://localhost:5173`** in your browser.

### Production Build
```bash
npm run build
npm run preview
```
