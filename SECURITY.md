# Security Policy

## Architecture & Threat Model

KeyCraft Arena is a 100% client-side static Single Page Application (SPA). User profiles, typing telemetry, streaks, and settings are stored strictly inside each visitor's browser `localStorage`. The application does not operate a backend server or transmit user data to external databases.

## Reporting a Vulnerability

If you discover a security issue (for example, an XSS vector in custom sandbox input, a service worker caching issue, or a vulnerable dependency), please report it responsibly:

1. **Do not** open a public GitHub issue with exploit details.
2. Use GitHub's **Private Vulnerability Reporting** ("Security" tab -> "Report a vulnerability") on `vipin-dev3/KeyCraft-Arena`, or contact the maintainer directly via GitHub.
3. Include clear reproduction steps, affected files or versions, and any suggested mitigation.

We aim to acknowledge reports within 72 hours and ship verified fixes promptly.
