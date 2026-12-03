---
name: debug-systematically
description: Isolate and verify a reproducible software bug or failing test. Use when the user reports unexpected behavior, a regression, or a fix that did not work and wants help finding the cause.
license: MIT
metadata:
  author: Anson Koh
  version: "1.0"
---

# Debug systematically

1. Capture the expected behavior, actual behavior, smallest input, and exact command or steps. Reproduce it on the current version. If reproduction fails, report the missing evidence and narrow the conditions.
2. Locate the first point where observed state differs from expected state. Use the smallest relevant test, log, or inspection to separate likely causes. Keep temporary diagnostics free of secrets and personal data.
3. Preserve a failing check tied to the symptom if feasible. Change the smallest piece that explains the failure. If the fix fails, use the result to update the hypothesis before editing again.
4. Run the original repro, the regression check, and relevant nearby tests. Remove temporary diagnostics. Report the cause, change, commands, and any behavior that still needs verification.
