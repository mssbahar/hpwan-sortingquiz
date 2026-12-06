# Scoring (Version 5)

This is the algorithm in the site. The rules it implements are [plans-and-rules-v5.md](plans-and-rules-v5.md). Version 4 scoring is archived in [archive/scoring-v4.md](archive/scoring-v4.md).

## What earns House points

Only a question with `kind: "house"` adds to the four House totals. Each selected answer contributes the integer vector stored on that option. Expression questions and comparison questions add zero.

For every general House question, the four options together give each House exactly 4 points. Allowed shapes in the bank are `4` and `2+2`. A participant’s sixteen core House answers therefore allocate 64 points. Each extra general question selected in the adaptive round adds 4 allocated points, up to 76.

```
raw[house] = sum of selected general answers
allocated = 4 × number of general answers
share[house] = raw[house] / allocated × 100
```

Displayed percentages use largest-remainder rounding. When two Houses have the same remainder and the same raw score, the attempt seed rotates which one receives the extra percent. The four displayed percentages add to 100. They are a share of allocated points, not a probability.

Ranking uses the raw totals. The bars stay in the fixed order Gryffindor, Ravenclaw, Hufflepuff, Slytherin so the page does not reshuffle when a rounded percent and a raw total disagree.

## Ties and close results

An exact tie for the highest raw score stays a joint match. No seed, title, comparison score, or expression trait breaks it.

A House is close when its raw score is within 10% of the allocated points of the leader. The threshold is the provisional value from Version 4. It is not a calibrated confidence score. A sole leader with one other House inside that gap is described as close. Three or four Houses inside the gap are described as mixed.

A secondary House is named only when it has the unique second raw score and at least two selected answers, in different contexts, carry a supporting `value.{House}.*` tag. A tie for second place is not broken.

Comparison answers store a signed preference from −2 to +2 for the named pair. Positive favours the first House in the question’s pair. That sign can be mentioned as a trade-off. It never changes the raw totals or the displayed leader.

## Adaptive questions 22–25

After the 21 core questions, four questions are chosen from the approved bank. The choice is recomputed from the attempt seed, the questions already shown, the raw scores, the close set, and the evidence ledger. A question is not repeated. A near-duplicate stem (English token overlap of 0.72 or higher, same kind) is skipped when another candidate exists.

Questions 22–24:

1. If two or more Houses are close, rank unused general questions by mean squared score separation across the close pairs, then a context not yet used, then a less-used dimension, then the seed. The separation is the average, over the four options and the close pairs, of the squared difference between the two Houses’ points on that option.
2. If the ranking is clear, choose an expression question. Priority is a second context for a trait chosen once, then a question that could confirm or diverge from a trait already chosen, then a family not yet chosen, then the seed.
3. On question 24 only, a comparison question may be used when exactly two Houses are close, no comparison has been used yet, and either no general question separates them or every separating general question repeats a context already seen. At most one comparison is used. If that pool is empty, a general question is used instead.

Question 25 is always an unused expression question, chosen with the same expression priority.

Changing an earlier answer clears the later adaptive questions and their answers. The core order and earlier answers stay.

## Session

`sorting-ceremony-attempt` is schema 5 and stores the bank version, scoring version, seed, form, core order, adaptive ids and reasons, option orders, selections, index, and reveal stage. A version 4 attempt is discarded. The language preference is stored separately and kept.

## What this does not do

Scores are not adjusted to make the four Houses win equally often. There is no four-letter type. Human comprehension testing has not been run.
