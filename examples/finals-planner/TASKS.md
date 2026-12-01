# TASKS.md: FinalsPlanner v0.1

| # | Task | Satisfies | Verify by |
|---|---|---|---|
| 1 | Input validation: course, date, difficulty, cap; exam must be after the start date | AC6 | `node test.js` (AC6 case) |
| 2 | Scheduler `makePlan()` as a pure function: daily cap, nothing on/after exam day, harder courses get more hours, spread over days | AC1, AC2, AC4, AC5 | `node test.js` (AC1, AC2, AC4, AC5 cases) |
| 3 | `.ics` export `toICS()`: one event per block, all-day exam events, CRLF, escaped text, folded lines | AC3 | `node test.js` (AC3 structure) + import into Google Calendar by hand |
| 4 | Page: exam form + list, settings, "Generate plan", plan table by day, per-course summary | AC1–AC6 visible in UI | Open `index.html`, add 3 exams, generate |
| 5 | "Download .ics" button + remember inputs in browser storage | AC3, Should | Download, import, refresh the page |

- [x] Task 1
- [x] Task 2
- [x] Task 3
- [x] Task 4
- [x] Task 5
