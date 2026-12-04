# The Sorting Ceremony

An unofficial, fan-inspired ceremony. Twenty-five everyday questions suggest a Hogwarts house and a 16-type preference. Nothing is sent to a server. There is no account and no analytics.

## Install

```bash
npm install
```

## Local development

```bash
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

## Tests

```bash
npm test
```

The suite checks the 164-question bank, the balanced forms, house and MBTI scoring, adaptive selection, archetypes, and old session rejection. `tests/simulation.test.ts` also runs 100,000 seeded response patterns and rewrites `docs/simulation-report.md` from that run.

## Production build

```bash
npm run build
npm run preview
```

The static site is written to `dist/`. This repository does not deploy it. The app uses client-side routes, so a host should serve `index.html` for unknown paths.

## How a result is made

Each answer is worth 4 house points, split across one or more houses, or it is a dedicated personality or comparison item with no general house points. A core form offers 76 points to each house. Percentages add to 100. An exact tie stays a joint match. Personality letters are scored separately and never choose the house. The last two questions adapt to close houses or unclear letters. The full rules are in [docs/scoring.md](docs/scoring.md). The latest simulation numbers are in [docs/simulation-report.md](docs/simulation-report.md).

House names and personality letters stay in English. The interface switches between English and Bahasa Melayu without changing the questions, the order, or the scores.

Castle photographs are loaded from `public/art/` when they are present. The SVG emblems and the page atmosphere still work when those files are absent.
