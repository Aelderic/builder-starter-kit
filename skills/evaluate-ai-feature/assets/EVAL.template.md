# Eval plan

**Behavior** — [Who uses the feature, what goes in, what should come out.]

**Output and boundaries** — [Required fields, allowed actions, and what to do when evidence is missing.]

| Case ID | Input or fixture | Expected result | How to grade |
|---|---|---|---|
| typical | [Representative input] | [Expected output or state] | [Code check or rubric] |
| ambiguous | [Missing or unclear fact] | [Abstain, ask, or use a null value] | [Explicit check] |
| regression | [Past failure] | [Expected behavior after the fix] | [Explicit check] |

**Release gate** — [Required cases and failures that block release.]

| Run | Prompt and model version | Case set | Passes and failures | Latency or cost |
|---|---|---|---|---|
| Baseline | | | | |
| Candidate | | | | |

**Decision** — [What will ship, what needs work, and why.]
