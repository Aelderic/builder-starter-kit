---
name: review-before-commit
description: Review proposed changes for scope, correctness, sensitive data, and test coverage before a Git commit. Use for a pre-commit review or when someone asks if their change meets the spec.
license: MIT
metadata:
  author: Anson Koh
  version: "1.1"
---

# Review before commit

1. Read the task and its acceptance criteria. Run `git status --short`, `git diff`, and `git diff --staged`. Open relevant new files listed by status. If there is no Git repo, review the supplied files and explain which comparison is unavailable.
2. Check each proposed change against the intended behavior. Look for unintended edits, missing validation, exposed credentials or private records, unnecessary dependencies, and leftover debugging code. Verify new packages against their publisher. Preserve legitimate author and source credits.
3. Run the checks named in the project rules. For a UI or integration criterion, inspect the corresponding behavior where possible. Classify each criterion as passed, failed, or unverified. State why a check is unverified.
4. Put actionable findings first, with the file or line, impact, and smallest fix. Report the command and outcome for checks you ran. Refer to credentials by location only. If an exposed one is live, recommend revocation or rotation.
5. Suggest a concise commit subject and, where helpful, a body explaining why. Make edits or a commit only when requested.
