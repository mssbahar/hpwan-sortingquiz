# The Sorting Ceremony

An unofficial, fan-inspired personality quiz. Fifteen everyday situations suggest which of four houses — Gryffindor, Ravenclaw, Hufflepuff, or Slytherin — is closest to the way someone makes choices. Nothing is sent to a server. There is no account and no analytics.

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

## Production build

```bash
npm run build
npm run preview
```

The static site is written to `dist/`. Deploy that folder to any static host (Netlify, Vercel, GitHub Pages, or a plain web server). The app uses client-side routes, so the host should serve `index.html` for unknown paths.

## Scoring

Each answer has a hidden primary house (3 points) and secondary house (1 point). A question’s four answers give every house exactly one primary opportunity and one secondary opportunity. Only the final choice for each question is scored, so changing an answer replaces the previous points instead of adding to them.

A finished attempt always distributes 60 points. The percentage shown for a house is that house’s points divided by 60. Decimals are turned into whole numbers with the largest-remainder method, so the four percentages add up to 100. If two remainders are equal, the extra percentage point goes to the higher raw score, then to the house with more primary-trait answers. That last step only affects the displayed numbers.

The highest score is the primary house. If several houses share it, the one with more primary-trait answers is chosen. If those counts are also tied, the result is a joint match. The next house, or tied group, is the secondary match. A unique leader within 3 points of the next house is described as a close match. Ties are never broken at random or by a fixed house order.

House names stay in English in both languages. The interface can be switched between English and Bahasa Melayu without changing answers, question order, or scores.
