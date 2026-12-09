---
title: KeyCraft Arena
emoji: ⌨️
colorFrom: blue
colorTo: indigo
sdk: static
app_file: dist/index.html
pinned: false
---

# KeyCraft Arena ⌨️

**KeyCraft Arena** is a responsive, multi-tier typing web application built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. It dynamically adapts its gameplay mechanics, visual theme, and audio-visual feedback across three distinct skill tiers: **Kids (Easy)**, **Youth/Intermediate (Medium)**, and **Adults (Hard)**.

All user accounts, progress, high scores, and theme settings are saved **locally on each user's device** (`localStorage`), ensuring zero server maintenance, zero database fees, and 100% visitor privacy.

---

## 🌐 Deploy to Vercel or Render

KeyCraft Arena is pre-configured with `vercel.json` and `render.yaml` for instant static deployment.

### Option A: Deploy to Vercel (Recommended — 2 Minutes)

1. Go to [vercel.com](https://vercel.com/) and sign in with your GitHub account.
2. Click **"Add New..."** → **"Project"**.
3. Import your GitHub repository: **`vipin-dev3/KeyCraft-Arena`**.
4. Vercel automatically detects the Vite configuration:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**.
6. Your live web app URL (e.g. `https://keycraft-arena.vercel.app`) is ready instantly with free automatic HTTPS and global edge CDN!

---

### Option B: Deploy to Render (Free Static Site)

1. Go to [render.com](https://render.com/) and sign in.
2. Click **"New +"** → **"Static Site"**.
3. Connect your GitHub repository: **`https://github.com/vipin-dev3/KeyCraft-Arena`**.
4. Configure the build parameters:
   - **Name:** `keycraft-arena`
   - **Branch:** `main`
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. In **Redirects / Rewrites**, add the SPA rewrite rule (already pre-set in `render.yaml`):
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
6. Click **"Create Static Site"**. Your website will be live at `https://keycraft-arena.onrender.com`.

---

## 🔒 100% Local-Device Privacy & Data Architecture

Anyone visiting your deployed link can register a profile, customize themes, and play. **No database server is used or needed:**

- **Isolated Per-Device Storage:** Every player's credentials, PIN, high scores, streaks, unlocked stickers, and custom themes are stored in their own browser's `localStorage`.
- **Zero Shared Data Leaks:** Player A cannot see or modify Player B's accounts; each device maintains its own private typist records.
- **Offline & Instant:** Loads in milliseconds with zero latency from database calls.
- **Easy Reset:** Players can clear their local accounts and records at any time using the in-app "Delete All Old Accounts" button.

---

## 🌟 Core Features

### 🏠 1. Landing Homepage & Tier Selector
- **Welcome Hub:** Dynamic entry screen allowing players to explore and select their skill tier (**Kids Discovery**, **Youth & Medium**, **Adults & Pro**).
- **Interactive Previews:** Live preview of letter builders, combo momentum bars, and code syntax snippets directly on each mode card.
- **Return Home Anytime:** Click the **Home** button or brand logo in the navigation bar to return to the hub.

### 👤 2. Mode-Specific Player Avatars
Each skill mode features 8 custom avatars tailored to its audience:
- **Kids Discovery (Animals & Nature):** Clever Kitten (`Cat`), Loyal Pup (`Dog`), King Lion (`Crown`), Wise Owl (`Bird`), Sunny Fish (`Fish`), Curious Beetle (`Bug`), Bright Sun (`Sun`), Kind Buddy (`Heart`).
- **Youth / Medium (Arcade & Velocity):** Lightning Striker (`Zap`), Streak Blaze (`Flame`), Arcade Champ (`Gamepad2`), Rhythm DJ (`Music`), Beat Rider (`Headphones`), Speed Runner (`Trophy`), Velocity Ace (`Gauge`), Trail Blazer (`Compass`).
- **Adults / Pro (Software & Precision):** Syntax Ninja (`Code`), Console Hacker (`Terminal`), System Architect (`Cpu`), Binary Sage (`Binary`), Data Engineer (`Database`), Fullstack Builder (`Layers`), Security Sentinel (`ShieldCheck`), Branch Master (`GitBranch`).

### 🏎️ 3. Ghost Racer Duel Track (Medium & Hard Modes)
- **Live Pacer Race:** Race in real-time against a translucent Ghost Avatar calibrated to your personal best or target pace (e.g. 50, 70, 90, 110 WPM).
- **Lead Indicator:** Dynamic HUD displays whether you are leading or trailing the ghost pacer.

### 🎛️ 4. Procedural Mechanical Switch Audio Profiles
Switch between 4 distinct keyboard acoustics powered by the **Web Audio API**:
- **Modern Tactile:** Balanced responsive mechanical switch click.
- **Cherry MX Blue:** Sharp, crisp, satisfying clicky snap.
- **Gateron Brown / Thock:** Warm, deep acoustic thock with low resonance.
- **Vintage Typewriter:** Heavy mechanical clack with authentic carriage return bell on `Enter`!

### 🗺️ 5. Keyboard Error Heatmap & Weak-Key Drill Generator
- **Live Keyboard Heatmap:** Overlay lifetime typo frequencies directly onto the virtual keyboard keys.
- **1-Click Drill Generator:** Scans your worst keys (e.g., `Z`, `X`, `Q`, `;`) and generates a targeted practice sprint to eliminate finger friction.

### 📜 6. Classroom & Milestone Certificate Generator
- **Official Certificate of Excellence:** Achievement certificates featuring student name, award title, WPM, accuracy, date, and security seal.
- **Print & Export:** Clean print preview styling for physical certificate printing (`window.print()`).
- **Telemetry CSV Export:** One-click download of complete typing session history and problematic key logs.

### ⌨️ 7. Ergonomic Keyboard Layouts
- Switch between **QWERTY**, **Dvorak**, and **Colemak** matrix layouts on the visual keyboard with dedicated finger zone guidance.

### 🎨 8. Kids Mode with Collectible Stickers & Hints Mode
- **4 Progressive Islands:** Level 1 (3-Letter CVC), Level 2 (4-Letter Rhymes), Level 3 (5-Letter Toys), Level 4 (6-Letter Champions).
- **24 Collectible Stickers:** Animals, Toys, and Nature stickers to collect and place on the interactive **Picture Scene Canvas**.
- **Hints Toggle Mode:** Easily toggle between Guided Learning Mode (ghost letters, hint cards, animated hands guide) and Challenge Mode.

---

## 📁 Directory Architecture

```
src/
├── components/
│   ├── auth/
│   │   └── RegistrationLayout.jsx    # Fullscreen typist registration & account setup
│   ├── home/
│   │   └── HomePage.jsx              # Landing homepage with 3-tier selector & previews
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

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```
