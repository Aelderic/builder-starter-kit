---
name: build-in-steps
description: Build a project from an agreed spec in small, verified commits. Use when the user has requirements and wants a coding agent to plan and implement one task at a time.
license: MIT
metadata:
  author: Anson Koh
  version: "1.2"
---

# Build in steps

1. Read the spec, project rules, current task plan, and relevant code. Identify the goal, constraints, and numbered acceptance criteria. Resolve missing decisions that affect the work.
2. Draft or reuse a plan with one observable check per task. Follow an approved plan. Ask about scope changes before implementing them.
3. Implement one task. For a bug, reproduce the failing behavior first. Add or update a check when it can guard against a regression. Keep the edits focused and follow the project’s dependency policy.
4. Run the task check and existing tests. For UI work, exercise the affected flow. Record the command, result, and any manual check still needed. If a fix fails, use the new evidence to test a possible cause.
5. Mark verified work in `TASKS.md` before staging. Review new, staged, and unstaged files. Commit the task, tests, and plan update together if commits are in scope. Use a subject such as `feat: respect daily hour cap (AC1)`. Add a short body when it explains a decision.
6. Continue through the requested tasks. Finish with the covered criteria, evidence, and outstanding checks. Explain the changes in terms a student can use to reproduce them.
