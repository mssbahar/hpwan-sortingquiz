# Plans and rules

**Historical Version 4 record.** The live rules are [plans-and-rules-v5.md](plans-and-rules-v5.md). This page is kept so the earlier House-plus-MBTI design can still be read. It is not the scoring or question bank now running on the site.

This is the record of how The Sorting Ceremony was planned, what replaced the first version, and which rules are in force now. Detailed workings stay in the files named at the end. A note here is a live rule only when this page says it is.

The site is an unofficial, fan-inspired ceremony. It suggests a Hogwarts house and one of 16 personality types from 25 everyday questions. Nothing is sent to a server. There is no account and no analytics. The credit on the page is “Made by Safwan” (“Dibuat oleh Safwan”).

## Where it started

The first ceremony was a 15-question bilingual quiz in `src/data/questions.ts`. That file was read, then removed.

- Every answer gave one house 3 points and another house 1 point.
- Each question gave every house one primary chance and one secondary chance.
- A finished result always totalled 60 points.
- An exact tie was broken by counting primary answers.
- The four answers often lined up as acting, analysing, helping, and planning.

That last pattern is why the later bank uses mixed motives instead of one house per answer. The ceremony shell, house themes, and the English / Bahasa Melayu switch were kept.

No Pottermore, Keirsey, or OEJTS item was opened or copied. House motives and the E/I, S/N, T/F, and J/P directions follow the project specification, not a published test. The wording has not been reviewed by a psychometrician or a native-speaker study.

## The version 4 plan

Version 4 replaced the 15-question quiz. These were the rules of that plan, and they still govern scoring unless a later section says otherwise.

### What the ceremony is

- 25 questions. Each has four answers. The person picks one.
- No second choice, no skip, and no replacement question. The old “restore skipped evidence” path was not built, because skipping was removed.
- English and Bahasa Melayu. The language can change without changing the questions, the order, or the scores.
- House names and the personality letters stay in English in both languages.
- The saved attempt is schema version 4, under `sorting-ceremony-attempt`. A session that is not a valid version-4 attempt, including an old 15-question session, is thrown away. Language is stored separately, so clearing an attempt does not reset the language.

### What one attempt contains

A stored seed picks one of seven forms. The first 23 questions are fixed for that attempt, then shuffled. Answer order is shuffled separately and stored. Scoring reads answer ids. It does not read the position on the screen or the translated sentence.

Those 23 questions are:

- 7 house-only questions, from different dimensions.
- 12 hybrid questions, exactly 3 on each personality axis. Across those 12, each of the six house pairs appears twice.
- 4 dedicated personality questions, exactly 1 on each axis.

Questions 24 and 25 are chosen on the device after question 23, then again after question 24. They follow whatever is still unclear: a close pair of houses, or an unclear letter. Changing an earlier answer drops those follow-ups and their answers. A refresh uses the stored ids, so the quiz does not reshuffle.

The full bank has 164 questions. A person never sees all of them. The text of every item, with both languages and the score on each answer, is in `docs/questions.md`.

### House scoring

House-only and hybrid answers carry a house vector. The four numbers in one answer always add to 4. The allowed shapes are `4`, `3+1`, `2+2`, and `2+1+1`. Dedicated personality questions and comparison questions add nothing to the general house total.

A house-only question offers 4 points to each house across its four answers. Any 7 of them are worth 28 points per house. The 12 hybrids are built so each house can receive 48 points from them. Together, the 19 general house questions offer 76 points to each house. The displayed total is 4 times the number of general house questions the person answered. Adaptive house questions can raise that to 80 or 84.

Percentages use the largest-remainder method and add to 100. If two houses share a remainder and a raw score, the extra percentage point rotates by the attempt seed among those houses only. Gryffindor is not permanently first.

An exact raw-score tie stays a joint match. The personality letters never break a house tie. The old primary-answer-count tie-break is gone.

Two houses are close when the gap from the leader is at most 10% of the allocated points. On a 76-point core, a gap of 7 qualifies and a gap of 8 does not. These cut-offs are design choices. They are not calibrated scores.

### Personality scoring

Hybrid answers add `+1` or `-1` on one axis, with two answers on each pole. The same motive keeps the same house vector when only the letter changes. Dedicated answers use `+2`, `+1`, `-1`, and `-2`.

Positive points favour E, S, T, and J. Negative points favour I, N, F, and P.

An axis index is the signed total divided by the absolute weights actually answered. The bar is `50 + 50 × index`. The bands are response indicators, not probabilities:

- slight through 0.20
- moderate through 0.60
- consistent above that

A finished result always shows four letters, one of the 16 types. The letter X is not shown. If an axis adds up even, the side with more answers is used. If that count is also even, the attempt seed picks a side, and a refresh keeps that letter. The band can still be called undetermined when the signed total is 0. A slight axis can show one alternative code.

### Comparison scoring

Comparison questions are a separate signed index. They do not change the four percentages. They can move the primary house only when all of these are true:

- the two houses were already within 10% of the allocated points
- both comparison answers favour the same house
- the combined absolute score is at least 3
- at least 15 general house answers exist

One comparison cannot move the house, because its largest absolute score is 2. A positive comparison score favours the first house in the pair. Otherwise the raw leader, or the joint match, stands.

### What the simulation is allowed to do

A check of 100,000 seeded answer patterns is recorded in `docs/simulation-report.md`. It is a response-pattern check. It does not measure whether the wording is obvious. Win rates were not flattened to look equal. Weights were not retuned to force equal house or type frequencies. A low rate of follow-ups changing the house is treated as follow-ups confirming a close result, not as a failure.

## Decisions after the plan

These came from using the built ceremony. They override the earlier presentation, not the scoring rules above.

### What was taken off the page

- The long disclaimer about an unofficial fan experience, unvalidated psychology, and no link to the official franchise or the official Myers-Briggs assessment. It is not shown.
- The development “testing notes” panel.
- The letter X as a displayed personality letter.
- A separate house page and a separate personality page. `/house` and `/mirror` only send the person to `/result`.
- The “Challenge Your Friends” button. Share, save, copy, and retake remain.

### How the reveal works now

The quiz finishes, the sorting hall plays, and then one result page opens. House and type are one person: the portrait sits in the house room, the house crest is on that picture, and one line names both, such as Gryffindor · ISTJ.

The Sorting Hat letter is several paragraphs about that person, not one sentence. It stays sealed until it is opened. The writing under the letter follows the house, the four letters, and the themes the answers actually repeated. A growth line is not a copy of a blind spot.

The ceremony must paint the hall and the line. It must not update itself in a loop, and it must not leave a black screen before the result.

### How the pages should look

Landing rooms are arches of different heights, not a row of equal cards. The facts under them are one line, not five boxes. The saved result card is the house room and the portrait together, with one identity line. It is not a split rectangle, and it does not print X.

Pictures in `public/art/` are original paintings for this site. Franchise stills are not used. The page still works if a photograph is missing: the emblems can be drawn, and the atmosphere remains.

## Rules in force now

1. Twenty-five questions, one answer each, no skip.
2. Seven balanced forms, seed-stable order, two adaptive questions.
3. House and personality are scored apart. Personality never picks the house.
4. An exact house tie stays joint. Percentages add to 100.
5. A finished type is always four letters. X is not shown.
6. Comparison can move the primary house only under the four conditions above.
7. Do not retune weights to force equal win rates.
8. Schema version 4 only. Older attempts are discarded.
9. English and Bahasa Melayu, with house names and letters left in English. Malay should read as its own sentences, not as English word order with Malay words.
10. One result page for house and type together. The letter describes that one person.
11. No disclaimer paragraph, no testing notes, no challenge-friends button.
12. Credit remains “Made by Safwan”.
13. The question files are the live bank. A rewrite that exists only in a notes file is not live.

## Written, but not adopted

These files are plans or reviews. They are not the current questions or a completed test.

- `docs/language-benchmark.md` revises a sample of items, including some scores. The file says those edits are proposals and are not in the question files. The live bank is unchanged by that file.
- `docs/comprehension-protocol.md` is a procedure for a later human read-through. It has not been run. Do not cite it as completed testing.
- `docs/language-review.md` is an editorial pass on some sentences. It is not a native-speaker study, and it does not mark all 164 items finished.
- `docs/scoring-changes.md` records particular wording and score corrections that were applied to named items. It also says hybrid numeric vectors were left in place because the forms depend on them, and that weights were not retuned.

## Where the working detail lives

| File | What it holds |
| --- | --- |
| `docs/scoring.md` | The scoring rules in full |
| `docs/questions.md` | All 164 questions, both languages, and each answer’s score |
| `docs/question-audit.md` | Intent notes generated from the bank |
| `docs/simulation-report.md` | The latest 100,000-run check |
| `docs/scoring-changes.md` | Named score and wording corrections that were applied |
| `docs/personality-prototypes.md` | Six scored examples and how two Gryffindor INTJ results differ |
| `docs/result-examples.md` | Headlines the composer actually produced |
| `docs/research-notes.md` | What was read, and what was not |
| `README.md` | How to run, test, and build |
