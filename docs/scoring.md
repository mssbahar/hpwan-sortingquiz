# Scoring

The ceremony asks 25 questions. Each one has four answers and one selected answer. There is no second choice, no skip, and no replacement question. Scenario F, which would have restored skipped evidence, is not implemented because skipping was removed.

## What a core form contains

A stored seed picks one of seven prevalidated forms. The first 23 questions are fixed for that attempt:

- 7 house-only questions, from different dimensions.
- 12 hybrid questions, exactly 3 on each MBTI axis. Across those 12, each of the six house pairs appears twice.
- 4 dedicated MBTI questions, exactly 1 on each axis.

The order of those 23 questions is shuffled only after the form has been checked. Answer order is shuffled separately and stored. Scoring reads answer ids. It does not read the position on screen or the translated sentence.

Questions 24 and 25 are chosen on the device after question 23, then again after question 24. Changing an earlier answer drops the adaptive questions and their answers. Refresh uses the stored ids, so the quiz does not reshuffle.

## House points

House-only and hybrid answers carry a house vector. The four numbers in one answer always add to 4. The shapes are `4`, `3+1`, `2+2`, and `2+1+1`. Dedicated MBTI questions and comparison questions add nothing to the general house total.

A house-only question offers 4 points to each house across its four answers. Any 7 of them are therefore worth 28 points per house. The 12 hybrids are built so each house can receive 48 points from them. Together, the 19 general house questions offer 76 points to each house, 304 in total. The participant’s chosen vectors are what get added. The displayed total is `4 × answered general-house questions`. Adaptive house questions can raise that to 80 or 84.

Percentages use the largest-remainder method and add to 100. If two houses have the same remainder and the same raw score, the extra percentage point rotates by the attempt seed among those houses only. Refresh stays stable, and Gryffindor is not permanently first.

An exact raw-score tie stays a joint match. MBTI never breaks a house tie. The old primary-answer-count tie-break is gone.

Two houses are close when the gap from the leader is at most 10% of the allocated points. For a 76-point core, a gap of 7 qualifies and a gap of 8 does not.

## MBTI

Hybrid answers add `+1` or `-1` on one axis, with two answers on each pole. The same motivation keeps the same house vector when only the letter changes. Dedicated answers use `+2`, `+1`, `-1`, and `-2`. Positive points favour E, S, T, and J. Negative points favour I, N, F, and P.

An axis index is the signed total divided by the absolute weights actually answered. The bar is `50 + 50 × index`. These bands are response indicators, not probabilities:

- slight through 0.20
- moderate through 0.60
- consistent above that

A finished result always shows four letters, one of the 16 types. If an axis adds up even, the side with more answers is used. If that is even too, the attempt seed picks a side, and the same attempt keeps that letter after a refresh. A slight axis can show one alternative code.

## Comparison

Comparison questions are a separate signed index. They do not change the four percentages. They can move the primary house only when all of these are true:

- the two houses were already within 10% of the allocated points
- both comparison answers favour the same house
- the combined absolute score is at least 3
- at least 15 general house answers exist

One comparison cannot do this, because its largest absolute score is 2. Otherwise the raw leader, or the joint match, stands, and the result says so.

## Session

The saved attempt is schema version 4. It stores the seed, form, core ids, answer orders, selections, index, adaptive ids and reasons, and the reveal stage. Anything that is not a valid version-4 attempt, including an old 15-question session, is discarded. Language is stored separately, so clearing an attempt does not reset the language.
