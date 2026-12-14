# Changelog

All notable changes to **KeyCraft Arena** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-14

### Added
- **Three Skill Tiers:**
  - **Kids Discovery:** Fill-in-the-blank Word Builder across 6 progressive islands, 24 collectible stickers with a drag-and-drop Sticker Album Canvas, and 5 educational minigames (A–Z Alphabets, Listen & Type Spelling Bee, Counting Items, Times Tables 1–12, Picture Math).
  - **Intermediate (Arcade Flow):** Timed sprints (`15s`, `30s`, `60s`, `120s`, untimed), live Ghost Racer duel pacer (`10–100 WPM`), cadence metronome, Top 200 words, Quotes, Punctuation drills, and Weak-Key drills.
  - **Pro (Code & Precision):** Multi-language Code Syntax practice (TypeScript, Python, Rust, Go, SQL, Shell), Developer Symbols & Brackets drills, IDE themes (VS Code, Matrix Phosphor, Dracula, Paperwhite), Strict 98% Accuracy Gate, Zen Mode, Sudden Death, and keystroke latency telemetry.
- **Audio & Ergonomics:** Procedural Web Audio API switch profiles (Modern Tactile, Cherry MX Blue, Gateron Brown, Vintage Typewriter), Web Speech API pronunciation with voice persona toggle, and interactive QWERTY / Dvorak / Colemak virtual keyboard with error heatmaps.
- **Local-First Profiles & Telemetry:** Multi-user profile manager (`userAuth.js`), isolated per-section dashboards (`storage.js`), mistake-preserving accuracy accounting across Backspace corrections, printable certificates, CSV telemetry export, 7-day streak calendar, and 2-player pass-the-keyboard duel.
- **PWA & Branding:** Appa & Aang logo branding, instant pre-React splash screen (`index.html`), animated `LoadingScreen`, offline service worker (`sw.js`), and `manifest.json`.
- **Engineering & Release Infrastructure:** Strict `oxlint --deny-warnings` checks, Vitest + React Testing Library test suite with v8 coverage, cross-platform GitHub Actions CI matrix, Dependabot, release workflow, reproducible screenshot script (`docs/generate-screenshots.mjs`), and Vercel / Render / Hugging Face Static Space deployment support.

[0.1.0]: https://github.com/vipin-dev3/KeyCraft-Arena/releases/tag/v0.1.0
