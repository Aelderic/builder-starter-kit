# TASKS.md: <project name> v0.1

> The plan your agent follows. Write it (or let the agent draft it) **after** SPEC.md and **before** any code.
> 3–8 tasks, each small enough to build and verify in one sitting, each tied to an acceptance criterion.
> See `examples/finals-planner/TASKS.md` for a filled-in version.

| # | Task | Satisfies | Verify by | Done |
|---|---|---|---|---|
| 1 | <smallest useful piece, e.g. input validation> | AC<n> | <test name, command or manual check> | [ ] |
| 2 | <next piece> | AC<n> | <...> | [ ] |
| 3 | <next piece> | AC<n> | <...> | [ ] |

## Ordering tips
- Start with logic you can test without a user interface (small, pure functions), then build the page on top.
- Put the riskiest acceptance criterion early, so problems show up while the project is still small.
- If a task grows past roughly 100 changed lines, split it. Small changes are faster to review and easier to undo.

## Definition of done (every task)
- [ ] The check in "Verify by" passes, and I have seen the output myself
- [ ] I read the diff and can explain what it does
- [ ] No secrets, no personal data, no changes unrelated to the task
- [ ] Committed with a message that names the AC, e.g. `feat: block study on exam day (AC2)`

## Session log
<!-- Optional, one line per session: what changed, what you learned, what's next.
     Example: 2026-12-05 · Task 2 done (AC1, AC2) · learned how Date objects handle time zones · next: .ics export -->
