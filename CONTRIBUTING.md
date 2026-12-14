# Contributing to KeyCraft Arena

Thank you for helping improve **KeyCraft Arena**!

## Development Setup

```bash
git clone https://github.com/vipin-dev3/KeyCraft-Arena.git
cd KeyCraft-Arena
npm ci
npm run dev
```

Requirements:
- **Node.js** `>= 20.19.0` (Node 20.x or 22.x LTS recommended)
- **npm** `>= 10`

## Quality Checks

Before opening a pull request, run the same checks enforced by CI:

```bash
npm run lint          # Oxlint with --deny-warnings
npm run test:coverage # Vitest unit & component tests + coverage
npm run build         # Production Vite bundle verification
```

### Optional Pre-commit Hooks

If you use [pre-commit](https://pre-commit.com/):

```bash
pip install pre-commit
pre-commit install
```

## Commit Style

Use [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` — New user-facing feature or gameplay mechanic
- `fix:` — Bug fix or telemetry correction
- `docs:` — Documentation, screenshots, or README updates
- `test:` — Adding or updating Vitest test cases
- `ci:` — GitHub Actions, Dependabot, or release workflow changes
- `chore:` — Tooling, dependency pinning, or non-functional cleanup

Explain *why* the change was needed in the commit message or PR description.

## Pull Request Process

1. Create a feature branch from `main` (`git checkout -b feat/your-topic`).
2. Keep changes focused and modular; preserve local-first privacy (`localStorage` only, no external telemetry).
3. Add or update unit/component tests for behavioral changes.
4. Ensure `npm run lint`, `npm run test:coverage`, and `npm run build` all pass cleanly.
5. Open a Pull Request using the repository PR template.
