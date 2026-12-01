# AGENTS.md: FinalsPlanner

## Project
- What: a single-page study planner that turns exam dates into a day-by-day plan and an `.ics` file.
- Spec: `SPEC.md` is the source of truth. Acceptance criteria are AC1–AC6.
- Plan: `TASKS.md` lists the tasks in order. Each names the AC it satisfies.

## Commands
- Run: open `index.html` in a browser (no server needed)
- Test: `node test.js` (Node 18+, no install step)

## How to work
1. Read SPEC.md, TASKS.md and the relevant files before editing.
2. Say which task you are doing and which AC it satisfies.
3. One task at a time, with small diffs.
4. Verify by running `node test.js` (and opening the page for UI tasks). Paste the output as evidence.
5. Commit with the AC in the message, e.g. `feat: respect daily hour cap (AC1)`.

## Conventions
- Vanilla JavaScript, no frameworks, no dependencies.
- Scheduling and `.ics` logic are pure functions in `planner.js`. Only `index.html` touches the DOM.
- Dates are local `YYYY-MM-DD` strings. Never use UTC midnight for exam dates.

## Guardrails
- No network calls, analytics or external fonts/scripts.
- Do not change SPEC.md; propose changes instead.
- Ask before adding files beyond index.html, planner.js, test.js and the docs.
