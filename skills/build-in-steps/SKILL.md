---
name: build-in-steps
description: Builds a project from SPEC.md in small, verified steps. It explores first, plans tasks mapped to acceptance criteria, implements one task at a time, shows evidence that each criterion passes, and commits. Use when the user has a SPEC.md or clear requirements and wants an AI coding agent to implement them safely and incrementally.
license: MIT
metadata:
  author: Anson Koh
  version: "1.1"
---

# Build in steps

Implement SPEC.md one small, verified step at a time. The user stays in control: plans are approved before code, and "done" always comes with evidence.

## 1. Explore (no edits)

- Read `SPEC.md`, `AGENTS.md` (if present) and the existing project files.
- Summarize in at most 6 lines: the goal, the acceptance criteria (AC1, AC2, ...), the tech constraints, what already exists, and open questions.
- Ask the user about any open question that blocks the plan.

## 2. Plan

- Write `TASKS.md` with 3–8 small tasks in build order. For each task, give the acceptance criterion it satisfies and how it will be verified (a test, a command, or a manual check).
- Ask the user to approve the plan before writing code.

## 3. Build one task

- Where practical, write or update the test for this task's acceptance criterion first, run it, and show that it fails.
- Implement only the current task, with a small diff (roughly 100 changed lines or fewer; split bigger tasks).
- Follow `AGENTS.md` conventions and the tech constraints in `SPEC.md`.
- Ask before adding a dependency, deleting files, or changing `SPEC.md`.

## 4. Verify with evidence

- Run the app or the tests. Show the exact command and its output (or describe the screenshot) that proves the acceptance criterion is met.
- If verification fails, fix and re-run. After two failed attempts, stop and explain what you tried and what you suspect.

## 5. Commit

- Before committing, review the diff: only this task's changes, all tests passing, no secrets or personal data, no unvetted dependencies. If the `review-before-commit` skill is installed, use it.
- Commit with a Conventional Commits message that names the criterion, e.g. `feat: respect daily hour cap (AC1)`.
- Tick the task in `TASKS.md`, then go back to step 3 for the next task.

## Finish

- When every Must criterion passes, report a table: criterion → status → evidence.
- Offer the Should items as follow-ups. Never start them without asking.

## Rules

- Never say something works without evidence.
- Never commit secrets. Read keys from environment variables and keep `.env` in `.gitignore`.
- Ask before running commands that change anything outside the project folder.
- Explain each change in plain language so the user learns from it.
