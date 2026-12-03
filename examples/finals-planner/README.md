# Worked example · FinalsPlanner

Give the planner your exam dates, difficulty ratings, and daily study limit. It schedules one-hour study blocks and exports a calendar file. All data stays in your browser.

## Try it

1. From the extracted kit, open `index.html` in this folder. The [10-minute walkthrough](../../START-HERE.md) gives you the three exams from the talk and the expected 54-hour plan.
2. With Node.js installed, run `node test.js` in this folder. The seven checks exercise scheduling, validation, and the structure of the calendar export. Compare them with [acceptance criteria AC1–AC6](SPEC.md).
3. To finish AC3 by hand, download the sample plan and import it into an empty test calendar. Expect **54 one-hour study events and 3 all-day exams**. Check the exam dates against the walkthrough. [Google Calendar import instructions](https://support.google.com/calendar/answer/37118?hl=en)

## Rebuild it yourself

Create a separate project folder. Copy the [idea](IDEA.md), [spec](SPEC.md), and [project rules](AGENTS.md) into it. If you want a commit history, run `git init` in the new folder. Keep this reference build available for comparison.

| Ask your agent | What to check |
|---|---|
| “Read SPEC.md and AGENTS.md. Summarize the goal and ask about anything unclear.” | You can explain what counts as done. |
| “Write TASKS.md. Map each task to an acceptance criterion and a way to verify it.” | Every criterion has a check. Compare with the [reference task plan](TASKS.md). |
| “For task 1, write a check that shows the missing behavior. Implement the smallest change that passes it.” | Run the check yourself. Read the changed files and commit the verified task. Repeat for the remaining tasks. |

At the end, run your own tests, then try the [reference test suite](test.js) alongside your `planner.js` if you used the same interface. Open the page and walk through the spec. The [reference UI](index.html) and [scheduling code](planner.js) are here if you get stuck.
