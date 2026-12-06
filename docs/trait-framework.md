# Trait framework (Version 5)

The House and the personality portrait are separate. A House is a relative preference among four motives. An expression tag is a way of acting in the situation that was asked. Neither is an ability, a diagnosis, or a measure of moral worth.

## Houses

| House | Orientation | What a point can mean | What a point does not mean |
| --- | --- | --- | --- |
| Gryffindor | Courage and conviction | Facing uncertainty, standing by a belief, speaking up, taking initiative | Being outgoing, fearless, or argumentative |
| Ravenclaw | Understanding and discovery | Curiosity, learning, originality, checking an assumption | Grades, technical skill, or being quiet |
| Hufflepuff | Fairness and commitment | Loyalty, reliability, patience, inclusion, fair treatment | Being passive, agreeable, or always helpful |
| Slytherin | Aspiration and resourcefulness | Ambition, strategy, opportunity, adaptability, a long-term aim | Leadership, wealth, manipulation, or secrecy |

Public result sentences use these four orientations. The bank also stores narrower value sub-tags such as `value.G.conviction`. Those sub-tags stay on the answer for audit. They are provisional editorial labels. A strong public claim still needs the evidence counts below, counted on the House orientation, not on every sub-tag as if it were its own personality type.

## Expression families

The same tags are used in every House. Definitions are the short glosses stored with the question bank.

| Family | Tags |
| --- | --- |
| Role and influence | `coordinates`, `independent`, `supports`, `shared` |
| Communication | `direct`, `reflective`, `listens`, `discussion` |
| Problem approach | `options`, `prepares`, `tries`, `evidence` |
| Response to obstacles | `persists`, `adapts`, `seeksHelp`, `reassesses` |
| Boundaries and priorities | `protects`, `honours`, `negotiates`, `balances` |

Choosing independent work is evidence of a preferred role, not a lack of leadership ability. Choosing to listen first is not proof of shyness. Choosing to ask for help is not proof of dependence.

The current bank marks every evidence row as support. It does not contain explicit contrast rows. When two different tags in the same family both reach the tentative threshold, the result describes the two situations instead of awarding a single role title.

## Evidence strength

Counts are distinct selected questions. Tags on the same question count once for that trait. Unselected options are not evidence that a trait is missing.

| Support | Allowed language |
| --- | --- |
| None | Omit the trait |
| One question | The specific choice only |
| Two questions in two contexts, no competing repeated tag in that family | “Your answers suggest you often prefer…” |
| Three or more questions in two or more contexts, no competing repeated tag | “You repeatedly chose…” |
| Two repeated tags in one family | The contextual difference, not one universal role |

## Titles

A title is optional. It requires a repeated expression pattern and, for the House-specific titles, that House as the sole raw leader. A leadership title requires repeated `expression.coordinates` and does not survive a repeated independent preference in other situations. “Quiet” requires repeated `expression.reflective` or `expression.listens`. If nothing qualifies, the page shows the House, or a plain motive line when that motive itself is repeated. A joint House result is not hidden by a title. The catalogue and its exclusions live in `src/data/descriptors.ts`.

## Letter

The Sorting Hat letter is assembled locally from the same ledger. The attempt seed may choose which equally supported opening fact appears first. It does not choose the House or invent a trait.
