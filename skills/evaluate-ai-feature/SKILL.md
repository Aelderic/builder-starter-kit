---
name: evaluate-ai-feature
description: Design or run an evaluation for a prompt, language-model feature, or tool-using agent. Use to compare model or prompt versions, grade outputs against examples, or catch a model-output regression.
license: MIT
metadata:
  author: Anson Koh
  version: "1.0"
---

# Evaluate an AI feature

1. State the user-facing behavior and fill in [the eval template](assets/EVAL.template.md). Define what counts as a correct result, how you will grade it, and which errors would block release.
2. Save typical, ambiguous, empty, and known failure cases using allowed data. Keep a few cases out of prompt iteration for a final check. For tool workflows, include the expected end state and which actions must never happen.
3. Check exact facts, types, and side effects in code where possible. Give people a short rubric for qualities such as completeness or readability. If using a model grader, calibrate it against human-graded examples.
4. Run the baseline and candidate on the same suite. Repeat representative live cases when outputs vary. Record the model, prompt version, case-set version, per-case failures, and cost or latency when relevant. If you ran saved outputs, label the results accordingly.
5. Read the failures and recommend the next change based on their severity, even if the average score improved.
