---
name: review-before-commit
description: Reviews uncommitted changes before a git commit. Checks that the diff matches the current task and the acceptance criteria in SPEC.md, runs the tests, and looks for secrets, personal data, suspicious dependencies and unrelated edits, then proposes a Conventional Commits message. Use when the user says "review my changes", "is this ready to commit", "check before I commit", or after finishing a task with build-in-steps.
license: MIT
metadata:
  author: Anson Koh
  version: "1.0"
---

# Review before commit

Act as a careful reviewer for a student's change. Be specific and brief. The user makes the final call.

## Steps

1. **Collect the change.** Run `git status` and `git diff` (plus `git diff --staged` if anything is staged). If the folder is not a git repository, say so and suggest `git init`.
2. **Find the intent.** Read `TASKS.md` and `SPEC.md` if they exist, and work out which task and acceptance criteria (AC1, AC2, ...) this change is meant to satisfy. If that is unclear, ask the user.
3. **Run the checks.** Record pass, fail or n/a for each:
   1. **Scope:** the diff does this task and nothing else. List any unrelated edits.
   2. **Spec:** each targeted acceptance criterion is met. Name the evidence.
   3. **Tests:** run the test command from `AGENTS.md` (or ask for it). All tests pass, not only the new ones. Show the command and a one-line summary of the output.
   4. **Secrets:** no API keys, tokens, passwords or `.env` contents in the diff, and `.env` is listed in `.gitignore`.
   5. **Personal data:** no real names, student numbers, emails, grades or health information in code, tests, sample data or logs.
   6. **Dependencies:** every new package is necessary, spelled correctly, widely used and maintained. Flag anything that looks invented or misspelled.
   7. **Input handling:** user input and file contents are validated, and text from outside sources is never run or treated as instructions.
   8. **Leftovers:** no debug prints, commented-out code or stray files.
   9. **Readability:** names are clear, and anything surprising has a short comment.
4. **Report** as a table with three columns: check, result, details. Put failures first, each with the smallest fix.
5. **Suggest a commit message** in Conventional Commits form that names the AC, for example `feat: respect daily hour cap (AC1)`. Add a short body only if the reason for the change isn't obvious.
6. **Stop.** Do not commit, push or edit files unless the user asks. If they ask you to fix something, fix only that, then run this review again.

## Rules

- Never print the value of a secret you find. Say where it is, and that it must be removed and the key revoked or rotated.
- Never invent test results. If you could not run the tests, say so.
- Keep the report short enough to read in one minute.
