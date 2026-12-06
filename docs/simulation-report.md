# Simulation report (Version 5)

The numbers below are the file written by `tests/simulation.test.ts` on the last run of that test (`docs/simulation-v5-results.json`). They are a numerical check. They are not a model of how real people answer, and they are not a human recognition test.

Method: 100,000 attempts. Seeds 1 through 100,000. The seven core forms rotate, so each form is used equally often. Inside an attempt, each of the four options is equally likely. Adaptive questions are then chosen by the live selector and answered the same way. House weights were not changed after seeing these counts.

The Version 4 simulation is archived in [archive/simulation-report-v4.md](archive/simulation-report-v4.md). The banks differ in how many questions award House points, so the two distributions are not a before-and-after experiment.

## Raw leaders after all 25 answers

| Result | Attempts |
| --- | ---: |
| Gryffindor | 21,861 |
| Ravenclaw | 21,989 |
| Hufflepuff | 21,766 |
| Slytherin | 22,133 |
| Exact tie for the lead | 12,251 |

## Close sets

Counted from the final raw scores. A close set includes the leader.

| Houses within 10% of the allocated points | Attempts |
| --- | ---: |
| 1 | 51,062 |
| 2 | 28,736 |
| 3 | 13,100 |
| 4 | 7,102 |

## Adaptive questions

Across 400,000 adaptive slots (4 per attempt):

| Kind | Times selected |
| --- | ---: |
| General House | 151,959 |
| Expression | 224,780 |
| Comparison | 23,261 |

The raw leader changed between the 21 core answers and the full attempt in 31,442 attempts. Under this uniform pattern, extra House questions often move a close result. That is expected. It is not evidence that the selector is succeeding or failing as a portrait of a person.

No attempt in the run repeated a question id. Every attempt’s House points summed to the allocated total.
