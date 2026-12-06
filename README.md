# The Sorting Ceremony

An unofficial, fan-inspired ceremony. Twenty-five everyday questions suggest a Hogwarts House and, when the answers support it, a short description of how you act. Nothing is sent to a server. There is no account and no analytics. Scoring stays on the device.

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

The suite checks the 144-question bank against `docs/sorting-v5-questions.md`, the seven core forms, House scoring, adaptive selection, evidence-based portraits, and rejection of older saved attempts. `tests/simulation.test.ts` runs 100,000 uniform seeded attempts and writes `docs/simulation-v5-results.json`. That run is a numerical check, not a human recognition test. Human comprehension testing has not been completed.

## Production build

```bash
npm run build
npm run preview
```

The static site is written to `dist/`. This repository does not deploy it. The app uses client-side routes, so a host should serve `index.html` for unknown paths.

## How a result is made

Sixteen of the core questions award House points. Five ask how you would act and award none. Four follow-up questions are chosen from the earlier answers. The last follow-up is always about how you act. Percentages add to 100 and describe the share of House points, not a probability. An exact tie stays a joint match. A personality title appears only when the same kind of choice shows up in more than one situation. The rules are in [docs/scoring.md](docs/scoring.md) and [docs/plans-and-rules-v5.md](docs/plans-and-rules-v5.md).

The interface switches between English and Bahasa Melayu without changing question ids, answer ids, order, or scores.

Castle photographs are loaded from `public/art/` when they are present. The emblems and the page atmosphere still work when those files are absent.
