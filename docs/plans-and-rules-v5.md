# The Sorting Ceremony — Version 5: plans and rules

**Status:** Proposed replacement specification for Version 4. Not implemented or validated. The original `plans-and-rules.md` remains the record of the currently documented version. Adopt this document as the new rules only when the V5 question data, scoring, composer and tests are implemented together.

**Experience goal:** Discover your House. Understand yourself.

The user should recognise their own choices, priorities and ways of behaving in the result, rather than receive a description of everyone in the same House. The ceremony is an unofficial fan-inspired reflection experience, not an official sorting test or a validated psychological assessment.

## A. What stays from V4

- Twenty-five everyday questions, four options each, one selection, no skip or replacement.
- English and natural Malaysian Bahasa Melayu. The user can change language without changing IDs, question order, answer order or results.
- Seven prevalidated core forms; seeded, reproducible question and answer order; on-device adaptive selection.
- Balanced House opportunities; score the meaning of the selected answer ID, never its screen position or translated wording. Preserve joint matches and avoid tuning weights to force equal winners.
- One integrated result page, sorting hall reveal, sealed Sorting Hat letter, original house-room art and portrait, house crest, save/share/copy/retake, missing-art fallback.
- No account, analytics, or server submission of answers. Keep generation and scoring local. No remote AI required.
- Preserve the credit “Made by Safwan” / “Dibuat oleh Safwan”. No development notes or challenge-friends button on the participant page.

## B. What changes from V4

| V4 | Proposed V5 |
| --- | --- |
| House plus four-letter MBTI type | House plus evidence-based individual portrait |
| 7 House-only, 12 hybrid, 4 MBTI-only, 2 adaptive | 16 House-value, 5 individual-expression, 4 adaptive |
| Hybrid options vary both House motive and MBTI preference | House motive and behavioural expression recorded independently |
| 164-item bank | Proposed 144-item bank, audited before release |
| Forced four-letter type and seed-based letter tie-break | No four-letter type, no replacement rigid personality classification |
| Comparison index may override a close raw House leader | Comparison evidence explains the result; only scored general House items change House totals |
| Schema 4 | Schema 5, versioned scoring and question bank |

A short footer such as “An unofficial fan-inspired experience for self-reflection” is recommended; this is a proposed change to the earlier decision to remove a long disclaimer. Do not claim clinical validity, scientific accuracy, or official affiliation. Do not bring back a long disclaimer panel.

## C. House model — values and motivations

The House is a relative preference across recurring motives. It is not a measure of goodness, intelligence, popularity, confidence, social style or ability. A person can demonstrate traits commonly associated with any House.

| House | Core orientation | Values to sample | Not sufficient evidence by itself |
| --- | --- | --- | --- |
| Gryffindor | Courage and conviction | Courage under uncertainty, principled action, initiative, willingness to face discomfort, speaking up | Extroversion, impulsiveness, argumentativeness, physical risk-taking |
| Ravenclaw | Understanding and discovery | Curiosity, learning, originality, independent thought, intellectual openness, examining assumptions | Grades, introversion, technical skill, overthinking |
| Hufflepuff | Fairness and commitment | Loyalty, reliability, patience, diligence, inclusion, fair treatment | Agreeableness, passivity, being nice, always helping |
| Slytherin | Aspiration and resourcefulness | Ambition, determination, opportunity, strategy, adaptability, long-term purpose | Leadership, wealth, manipulation, secrecy, selfishness |

Treat these as original design definitions for the fan project. No one trait is exclusive. A Slytherin may be loyal, a Hufflepuff may be ambitious, a Ravenclaw may be decisive and a Gryffindor may be reserved. The motive and the situation establish why a House score is warranted.

## D. Individual expression — independent of House

Use an evidence ledger, not MBTI and not a new rigid 16-type system. A trait tag describes what the answer actually supports. House tags describe motives; expression tags describe the way a motive is carried out. Both can appear on a single answer if genuinely expressed, but neither must be invented to complete a vector.

Initial expression vocabulary (candidate tags, not mandatory labels):

| Family | Example tags / contrasting modes |
| --- | --- |
| Role and influence | coordinates others; contributes independently; supports coordination; shares influence |
| Communication and relationships | direct expression; private reflection; listens first; seeks discussion; supports others |
| Approach to problems | explores options; prepares in advance; learns by trying; examines evidence |
| Response to obstacles | persists with approach; adapts approach; seeks help; reassesses goal |
| Boundaries and priorities | protects own time; honours commitments; negotiates expectations; balances competing needs |

Use the same expression vocabulary across all four Houses. Leadership must never be a prerequisite for Slytherin or Gryffindor. Choosing independent contribution is evidence of preferred role, not a deficit in leadership ability. Choosing private reflection does not prove shyness. Choosing to seek advice does not prove dependence. Opposing-looking behaviours can coexist in different contexts.

Each trait family must have a definition, explicit inclusions/exclusions, contrasting tags, eligible question IDs, and result-language templates in `docs/trait-framework.md`. Avoid interpreting a generic preference as a stable ability, mental-health condition or hidden motive that the participant never expressed.

## E. Question bank target and form blueprint

Proposed target: 144 questions (not a claim that a completed bank exists).

| Item class | Count | Purpose |
| --- | ---: | --- |
| General House-value | 96 | Four-House differentiation: 16 each across six dimensions |
| Individual-expression | 24 | House-neutral behavioural choices across five expression families |
| Pair comparison | 24 | Four items for each of the six House pairs; contextual corroboration only |
| Total | 144 | |

Dimensions for the general House-value bank: core values, motivation, everyday behaviour, competing commitments, pressure/failure, and reflection/growth. Add context tags such as friends, family, group tasks, personal projects and ordinary decisions. Avoid requiring employment, parenthood, academic achievement or franchise trivia to answer.

Each of seven forms contains 21 core questions:

- 3 core-value, 3 motivation, 3 everyday-behaviour, 3 competing-commitment, 2 pressure/failure and 2 reflection/growth items = 16 general House items.
- 5 individual-expression items, one per expression family.
- At least three different context categories and no more than four general items with the same context category; reject near-duplicate questions in a form.
- Every form satisfies the numerical invariants in section I. Audit exposure to each House motive, primary-answer strength and expression family; do not assume a balanced score sum ensures equally informative forms.
- Select a form using the stored seed, shuffle its 21 question IDs, then shuffle and store the option IDs separately. Questions 22–25 are adaptive (see section J).

The five expression-only questions are not MBTI questions. They exist to distinguish people inside and across Houses and do not affect the House score. The House assessment still starts with 16 general House items and can reach 19 when additional House evidence is needed. This is a deliberate compromise between sorting and individual recognition within 25 questions.

## F. Question writing rules

1. Start with a concrete preference to measure, then write the situation, four believable options, and only then assign scores and tags.
2. One clear decision per item. Do not ask respondents to choose an option containing three reasons when only one reason fits them. An option may include a second motive only if both are inseparable in the situation.
3. All options must be similarly reasonable, specific, and attractive. Do not give one House the obviously ethical or obviously intelligent answer and another the selfish or careless answer.
4. Ask what a person would actually prioritise, not which virtue they admire in the abstract. Mix behaviours, reasons, trade-offs, regrets and counterfactuals; avoid repeating the same four motivations in slightly different words.
5. Prefer tangible situations (an idea in a group, an invitation, a changed plan) over abstract metaphors. No magical trivia, House symbols, or direct House preference in scored items.
6. Do not hide predictable mapping by adding artificial secondary motives or random points. Vary context, conflict and option structure instead; shuffle answer positions. Some straightforward items will remain guessable. Test that empirically.
7. No negative stereotypes, diagnosis, forced self-disclosure or shaming. Do not infer leadership ability, moral worth or intelligence from a single choice.
8. Record the intended construct, rationale for every nonzero score, trait evidence, ambiguity, competing interpretations and language equivalence for each item. A generated checklist is not proof of human review.

## G. Bilingual writing rules

- English: everyday words, one short stem (one or two sentences), short options, no idioms or unnecessarily abstract expressions.
- Malay: natural Malaysian sentences written from the intended meaning, not a word-by-word translation. Use `anda` in questions and `saya` in first-person choices. `tak`, `nak`, `dah`, `macam mana` are acceptable when natural. Keep House names, Hogwarts and Sorting Hat in English consistently. Use common words rather than forced slang.
- Keep the same action, motive, certainty and intensity in both languages; neither language should add an extra reason or more admirable tone.
- Read both aloud. A bilingual reviewer must be able to paraphrase the same preference and scoring rationale from each language. If either version changes the construct, rewrite both or reconsider the item.
- Avoid arbitrary length caps that remove context; flag stems over 35 words or options over 20 words for review, not automatic rejection.
- Both languages get independently composed result copy with the same evidence and degree of certainty. Translate meaning, not metaphors.

## H. Data model and evidence

Proposed TypeScript-style schema (illustrative, adapt to repository types):

```ts
type House = 'G' | 'R' | 'H' | 'S';
type ItemKind = 'house' | 'expression' | 'comparison';
type Bilingual = { en: string; ms: string };
type Evidence = {
  traitId: string;
  context: string;
  polarity: 'supports' | 'contrasts';
  fact: Bilingual; // neutral paraphrase of selected behaviour or reason
};
type Option = {
  id: string;
  text: Bilingual;
  house: Record<House, number>; // all zero for expression / comparison
  evidence: Evidence[];
  comparison?: -2 | -1 | 1 | 2;
  rationale: string;
};
type Question = {
  id: string;
  kind: ItemKind;
  dimension: string;
  context: string;
  measures: string;
  stem: Bilingual;
  pair?: [House, House];
  options: [Option, Option, Option, Option];
};
```

Store question IDs, answer IDs, measured constructs and evidence for selected options. Contrast is explicit contextual evidence, not a negative mark for unselected answers. Never infer that someone lacks a trait merely because they chose a different option. The same question counts at most once towards a claim, even if several tags support it. Build an internal ledger from completed selections rather than from the result title or winning House. Invalidate claims when an earlier answer changes.

For each displayed claim, store the supporting IDs, explicit counterevidence IDs, and wording-strength category in development tests. Do not expose hidden scoring in the participant experience.

## I. House scoring

Retain a four-point integer vector for each general House answer. Allowed shapes: `4`, `3+1`, `2+2`, `2+1+1`; use only where the wording warrants every point. A single clear motive can receive `4`; mixed motives are not inherently better. Remove or rewrite an item when its defensible scoring cannot meet balance. Do not invent evidence to meet the vector.

For each general item, across all four options each House must receive exactly 4 points. The sixteen core general items therefore offer 64 points to each House across all available options; the participant receives 64 total points from their sixteen selections. Each additional general question adds four allocated points and equal offered points per House. Core forms must also match the multiset of available per-House score magnitudes across their 16 items; audit pairwise distinguishability and coverage, not just column totals. Design or adjust forms by item selection rather than altering meaning to hit a desired distribution.

Expression-only and comparison items add zero to all House scores. They add selected evidence for the profile. Comparison items retain a signed preference for the named pair, separate from the general House total; never convert their score into four-way percentages.

```
raw[h] = sum(selected.house[h] for all answered general House items)
allocated = 4 * generalHouseAnswered
share[h] = raw[h] / allocated * 100
closeThreshold = 0.10 * allocated // provisional; compare unrounded raw values
closeSet = houses whose raw score is within closeThreshold of the maximum
```

Display integer affinity shares using largest-remainder rounding, stable seed rotation for equal remainders with equal raw values. Percentages describe allocated points, not probabilities of belonging to a House. Sort by raw totals, not rounded shares.

- An exact top raw-score tie remains a joint match. No seeded House winner, MBTI, title, leadership trait or comparison score breaks it.
- A sole raw leader is the primary match; if others are close, explicitly mark a close result rather than exaggerating certainty. If three or four are close, acknowledge a mixed pattern rather than inventing a decisive runner-up.
- A secondary House may be named when it has a unique second score and at least two selected items from separate contexts genuinely support its motives. A tied second place is not resolved by a seed for narrative purposes. If evidence is thin, omit the secondary label; the full bars may still show all four.
- Comparison answers can corroborate or complicate a close result but cannot override the displayed general House leader. This explicitly replaces the V4 comparison override. Use a broad general House adaptive item if additional House-score resolution is needed.
- The 10% threshold is retained provisionally from V4, not a calibrated confidence threshold. Review after simulation and participant testing, never tune simply to make the distribution look even.

## J. Adaptive selection (questions 22–25)

Recompute after every answer. A deterministic selector uses the attempt seed, already shown IDs, raw House scores, close set, evidence coverage and context diversity. Never repeat an item or its close paraphrase. Candidates must come from the approved bank, not generated on the fly.

For Q22–Q24:

1. If at least two Houses are close, prefer an unused general House item that separates the currently close Houses, ideally in a new context. It must still offer four points per House across its options. With three or four close Houses, favour an item that distinguishes the whole close set, not just the top two.
2. If House ranking is clear, ask an expression item that fills a missing or one-off trait pattern or checks a conflicting expression across contexts.
3. On Q24 only, a pair-comparison item may be used when exactly two Houses remain close and no sufficiently useful unused general item is available, or when a comparison is needed for an explanatory trade-off and the remaining general candidates duplicate prior contexts. It must not change the House totals. At most one pair comparison per attempt in this proposal.

Q25 always investigates individual expression: choose a promising but under-supported claim, an unresolved contextual contrast, or an unmeasured family. If no such item exists, choose a distinct unused approved expression item. Do not promise a unique personality title when evidence stays weak.

Deterministic candidate ranking proposal: for a general item, rank first by mean squared score separation across all six or relevant close pairs (average over its four options and the close-pair set), then unused context, then undercovered dimension, then seeded order. For expression, prefer explicit eligible contrasts or a second context for a once-supported trait, then missing family, then seeded order. Precompute near-duplicate groups; check all selection branches have eligible fallbacks. If a needed general item is unavailable, use another approved unused general item and log the reason; if the bank cannot provide 25 valid distinct items, treat as a release-blocking configuration error. Re-evaluate all adaptive choices after changes; discard dependent later IDs and answers, preserve core order and any unaffected earlier selections.

## K. Trait evidence and strength

Use independent observations rather than a fake percentage score for leadership or other expression traits. For each tag, count distinct selected questions and distinct contexts explicitly supporting it, separately from explicit contrasts. Report the evidence, not a percentile.

| Evidence | Permitted output |
| --- | --- |
| 0 supporting questions | Omit the trait; unknown, not low |
| 1 supporting question | Specific observation tied to that situation; not a stable headline |
| 2 supporting questions in 2 contexts, no explicit contrast | Tentative preference: “your answers suggest you often prefer…” |
| 3+ supporting questions in 2+ contexts, no explicit contrast | Recurring pattern: “you repeatedly chose…” |
| Both supporting and contrasting selected evidence | Describe context or trade-off; don't flatten into one universal trait |

These thresholds are design heuristics, not validated psychometrics. Tags from the same question cannot be counted as separate evidence. Use the same rules for claims about the winner, secondary House, strengths and growth. A claimed tension needs actual choices that show competing values or an explicit trade-off; it is not automatically inferred from two high House scores.

## L. Personality titles: descriptors, not types

The title is assembled after scoring from a supported House orientation plus a supported expression pattern. Examples for design review only:

| House | Illustrative descriptors |
| --- | --- |
| Gryffindor | The Quiet Protector; The Principled Advocate; The Bold Pioneer |
| Ravenclaw | The Curious Explorer; The Independent Thinker; The Creative Problem Solver |
| Hufflepuff | The Steady Builder; The Fair Mediator; The Dependable Teammate |
| Slytherin | The Strategic Leader; The Independent Strategist; The Resourceful Achiever |

Do not force a match to this list. Build a reviewed bilingual descriptor catalogue with required evidence and exclusions; prefer a specific supported descriptor over a generic flattering title. A role descriptor such as leader requires repeated explicit choices to coordinate/influence, not just ambition. “Quiet” needs actual evidence of reserved expression, not the absence of leadership. If no expression descriptor reaches the tentative threshold, use only the House or a plain House-motive descriptor supported by repeated motive evidence. For joint matches, use a neutral evidence-supported title or no subtitle; do not hide the joint match. No fixed 16 or 64 buckets.

## M. Result page — one coherent person

Preserve the existing hall/room/portrait/crest reveal. Replace `House · MBTI` with `House · supported descriptive title`, or just the House when a title is not warranted. For a joint result, present both Houses without pretending a sole winner.

Suggested sections (only render supported sections):

1. House and descriptor, followed by one concise personal headline that does not merely repeat the descriptor.
2. “What matters to you” — two or three selected, recurring values with specific evidence.
3. “How you approach things” — expression and role preferences, independently of House.
4. “When things get difficult” — contextual decisions and response to setbacks, if measured.
5. “Where your values meet” — secondary House / meaningful tension, only when supported.
6. “Something to reflect on” — one gentle, actionable reflection tied to evidence; not an invented weakness or a claim about a traumatic past.
7. Affinity bars with short explanation; close/joint status where relevant.
8. Sealed Sorting Hat letter, several paragraphs, then share/save/copy/retake. The letter should add interpretation, not restate each card.

Do not force all sections to fill. No generic compliments, no contradictory stock claims such as “you are outgoing but sometimes enjoy time alone” unless the actual responses specify differing contexts. No claims about what others secretly think of the participant, predictions about their future, or claims of seeing their true unconscious personality.

## N. Sorting Hat composer

Local, deterministic composition: (1) score House; (2) collect evidence; (3) select strongest independent patterns; (4) check contrasts and coverage; (5) choose descriptor and headline; (6) select compatible bilingual paragraphs; (7) verify all claims trace to selected IDs; (8) render. Use stable seed only to vary equally supported wording, never to invent a trait or choose a House. Avoid fixed paragraphs keyed only by House.

Letter structure: open with a specific choice or tension; connect it to a recurring motive; distinguish the user's way of acting from a different person in the same House; name a secondary influence only if supported; offer a growth question or possibility grounded in the answers; close with the House decision. Aim roughly 140–220 English words when evidence supports it; shorter is preferable to padding. Malay may differ in length. Do not copy the original franchise's text.

Illustrative contrast (hypothetical evidence, not scored or tested attempts):

- Slytherin A repeatedly selects coordinating roles in group projects and shared plans, long-term outcomes, and seeking cooperation when blocked. Descriptor: The Strategic Leader. A letter can describe organising people around a goal.
- Slytherin B repeatedly selects independent contribution in projects and shared plans, selecting opportunities carefully, and adapting their own method after setbacks. Descriptor: The Independent Strategist. A letter can describe reaching goals through personal control of the work without making claims about shyness or inability to lead.

The difference must survive even if both have identical House percentages. Do not add a different story just because a seed or title differs.

## O. Illustrative bilingual items (not live bank)

### General House motive — opportunity

EN: You have time to take on one new project. All four options are possible. What would make you choose one?

BM: Anda ada masa untuk buat satu projek baru saja. Semua pilihan boleh dibuat. Apa yang paling menarik minat anda?

| ID | English | Bahasa Melayu | Proposed score |
| --- | --- | --- | --- |
| A | It gives me a chance to try something I believe is worth doing, even if it feels challenging. | Saya boleh cuba sesuatu yang saya rasa berbaloi, walaupun mencabar. | G4 |
| B | It lets me explore a question I've always wanted to understand. | Saya boleh cari jawapan kepada perkara yang dah lama saya nak faham. | R4 |
| C | It lets me contribute to something people are relying on. | Saya boleh bantu siapkan sesuatu yang orang harapkan. | H4 |
| D | It helps me reach a goal I've been working towards. | Ia membantu saya capai matlamat yang dah lama saya usahakan. | S4 |

Review note: mapping is relatively transparent. Use alongside less obvious trade-off items and review social desirability and bilingual equivalence before adoption. A possible cross-House motive such as diligence is not assigned points unless expressed.

### House-neutral expression — preferred role

EN: You're working on a group project. Everyone is capable, and no roles have been assigned. Which role would you prefer?

BM: Anda buat projek berkumpulan. Semua orang mampu buat kerja, tapi peranan belum dibahagikan. Anda lebih suka buat yang mana?

| ID | English | Bahasa Melayu | Evidence tag; House points |
| --- | --- | --- | --- |
| A | Organise the team and divide the work. | Susun kerja dan bahagikan tugas kepada ahli kumpulan. | coordinates others; 0 |
| B | Take responsibility for one part and work on it myself. | Ambil satu bahagian dan siapkannya sendiri. | contributes independently; 0 |
| C | Keep everyone updated and help the group work together. | Pastikan semua orang tahu perkembangan kerja dan bantu kumpulan bekerjasama. | supports coordination; 0 |
| D | Share ideas and decide together how to move forward. | Kongsi idea dan bincang bersama cara nak teruskan kerja. | shares influence; 0 |

Review note: this measures preferred role in this situation, not ability or lack of ability. A single selected option cannot assign a leadership title. Repeat the relevant preference in another context using an adaptive question when useful.

### Pair comparison — Hufflepuff / Slytherin

EN: You promised to help with a friend's project. A new opportunity now overlaps with that time. What matters most when you decide?

BM: Anda dah janji nak bantu projek kawan. Tapi ada peluang baru pada masa yang sama. Apa yang paling anda fikirkan sebelum buat keputusan?

| ID | English | Bahasa Melayu | Comparison only |
| --- | --- | --- | --- |
| A | Keeping my promise, even if I miss the new opportunity. | Tepati janji saya, walaupun terlepas peluang baru itu. | H +2 |
| B | Finding another arrangement that still gives my friend the help I promised. | Cari cara lain supaya kawan saya tetap dapat bantuan yang saya janjikan. | H +1 |
| C | Finding a way to take the opportunity while reducing the impact on my friend. | Cari cara untuk ambil peluang itu tanpa terlalu menyusahkan kawan saya. | S -1 |
| D | What this opportunity could mean for my longer-term goal. | Fikir apa yang peluang itu boleh bantu saya capai dalam jangka panjang. | S -2 |

All four add zero House points. B and C require special comprehension review because both seek accommodation but prioritise different outcomes. Do not assume one is inherently better.

## P. Privacy, presentation and state

Maintain local-only operation, original paintings, house-room compositions, different-height landing arches, one-line facts, one result page and existing route redirects. The hall should render reliably even when art fails or reduced-motion settings apply. No infinite update loop or black screen. Support keyboard selection, visible focus, readable contrast, mobile layout and language switching. Share cards show House(s) and supported title by default, not the full answer history; sharing the letter is an explicit user action.

Use `sorting-ceremony-attempt` schema version 5 with bankVersion, scoringVersion, seed, form, fixed core IDs, adaptive IDs/reasons, option orders, selections, current index and reveal stage. Discard incompatible V4 attempts rather than silently rescore them; keep language preferences separately. Validate IDs and versions on load. Recalculate derived results from selections. Refresh restores the same attempt. Retake creates a new attempt and seed.

## Q. Testing and validation plan

### Mechanical validation (before participant testing)

- Check bank count, four unique options, bilingual presence, valid House vectors, per-item column balance, no House points on expression/comparison, valid comparison sign, trait tags, form counts, score-opportunity magnitude symmetry, and no duplicate IDs or near duplicates per form.
- Exercise all seven forms, seeds, backtracking, refresh, reload, language changes, retake, invalid saved state, missing art and reveal stages. Check exact ties, rounded ties, close sets of 2/3/4, clear leaders, depleted candidates and boundary thresholds.
- Ensure comparison and expression options cannot change raw House totals; ensure adaptive general options can. Ensure total points are 64–76 and the bars total 100. Preserve exact top ties. Verify no option position changes a score.
- Construct matched response sheets: same House points, contrasting role preferences; identical answer IDs in both languages; same answers with different display order; mixed evidence; no evidence for leadership; close result; joint match. Expected: title/letter change only when evidence changes, never due to language or shuffled position.
- Validate all displayed claims against selected-answer evidence IDs and thresholds. With a single supporting leadership choice no leadership title is permitted; with no evidence the trait must be omitted. A growth line cannot introduce an unsupported flaw.

### Simulation

Re-run at least the V4 baseline of 100,000 uniform seeded attempts for the new bank and selector. Report raw leader distributions, exact ties, close sets, adaptive item mix and coverage, form differences, score separation, and changes from core to final. Test coherent motive-targeted and mixed response patterns, role-independent House outcomes, contradictory profiles, and plausible nonuniform option preferences. Record seeds, bank version and method. Do not force equal House win rates. Uniform response simulations test numerical behaviour, not recognition or psychological accuracy. Compare with the V4 baseline on clearly labelled measures; the different number of House items and adaptive rules limit direct comparison. Low change rate alone does not prove adaptive failure or success.

### Human comprehension and result recognition

Use the existing unrun comprehension protocol as the starting point. Recruit a small bilingual pilot with varied familiarity with Hogwarts (e.g. 12–20 initial participants, an exploratory target, not statistical validation). For each reviewed item ask for a paraphrase, intended reason, confusing wording and guessed House mapping. Compare equivalent choices across languages without relying on answer position. For results, use neutral questions before and after opening the letter: Which lines describe your actual choices? Which don't fit? Which feel generic enough for anyone? What important part of you was missed? Can you give a counterexample? Ask about the House separately from the individual profile.

Use blind comparison of own result against a same-House different-evidence result and a generic House description, in random order; ask which is closer and why. This is an exploratory recognition check, not proof of an objectively true personality. Where possible, retest after a short interval and investigate changes rather than treating all variation as error. Do not collect names or sensitive data; participant feedback can be voluntary and separate from the no-analytics site. Report actual completed counts and findings, not claims based on a planned protocol.

Suggested initial release checks: no known critical scoring/state bugs, every scored option reviewed for meaning in both languages, no unsupported strong claims in audited results, pilot feedback recorded and important comprehension failures revised. Record recognition rates and generic-line complaints; set quantitative targets after a pilot baseline rather than inventing a pass threshold. Label untested items honestly.

## R. Implementation sequence and documentation

1. Archive V4 plans, scoring, bank and simulation; don't silently overwrite historical reports.
2. Implement approved House and expression definitions, schema and item validation.
3. Audit 40 existing House items, rewrite suitable hybrid scenarios as single-purpose items, retire the 40 MBTI-only items and remove all MBTI scoring and UI. Review the 24 comparison items for V5 intent. Rebuild to the proposed bank target; reuse wording only when it passes review. A notes-file rewrite is not live.
4. Build and validate seven core forms; implement score, evidence ledger and adaptive selector.
5. Build result descriptors, bilingual composer, letter, UI and session version; remove old type-based title dependencies.
6. Run mechanical tests, simulations and human pilot, revise, then release the new bank and documentation together.

| File | Proposed V5 responsibility |
| --- | --- |
| `docs/plans-and-rules.md` | Adopted V5 policy (this proposal after approval) |
| `docs/trait-framework.md` | House definitions, expression tags and evidence rules |
| `docs/questions.md` | Export of the actual bilingual live bank |
| `docs/question-audit.md` | Item-level rationale, balance, language and review status |
| `docs/scoring.md` | Exact implemented algorithms and edge cases |
| `docs/scoring-changes.md` | Versioned change log |
| `docs/result-examples.md` | Outputs from real scored fixtures, paired same-House examples |
| `docs/personality-prototypes.md` | Evidence-grounded illustrative portraits, clearly marked |
| `docs/comprehension-protocol.md` | Human test procedure and separate completed findings |
| `docs/simulation-report.md` | Actual V5 simulation results only |
| `docs/research-notes.md` | Material consulted and limitations |
| `README.md` | Build, run, test, version and privacy instructions |

## S. Rules to adopt for V5 (supersede V4 only on implementation)

1. Twenty-five questions, four options, one selection, no skip; seven stable core forms of 21 plus four adaptive questions.
2. The only classification is Hogwarts House (including joint matches); no MBTI or forced replacement type.
3. House motives and individual expression are independently evidenced. Expression and comparison scores never decide House.
4. Balanced House vectors; scores follow actual meaning; no forced frequency balancing.
5. Exact top ties remain joint; close results are disclosed; point-share percentages sum to 100 and are not probabilities.
6. No seed-based personality decisions. Titles require evidence; unsupported traits and sections are omitted.
7. One result page and a sealed, specific, evidence-grounded letter. No stereotyped House descriptions or invented hidden truths.
8. Simple English and natural Malaysian Malay; equivalent choices, scoring, and certainty.
9. Local-only scoring and composing; schema 5; stable order; incompatible attempts discarded; language preserved.
10. Existing visual identity, sharing controls, credit and accessibility preserved; no development notes or challenge button.
11. Original questions and artwork; clear unofficial self-reflection positioning. No claims of validated personality accuracy.
12. Only implemented question data and verified outputs are live; proposals, simulations and human testing must be clearly distinguished.

**Open design decisions:** The 144-item target, 16/5 core split, four adaptive slots, comparison non-override policy, evidence thresholds and close threshold are proposed defaults. They need implementation checks and participant feedback. This document does not create the full bank, inspect the website source code, run a V5 simulation, or establish human validity. The three sample questions are drafts, not production items.
