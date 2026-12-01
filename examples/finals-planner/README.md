# Worked example: FinalsPlanner

The running example from the talk. It shows what each step of the loop leaves behind:

| Step | File |
|---|---|
| 1 · Idea | [`IDEA.md`](IDEA.md) |
| 2 · Spec | [`SPEC.md`](SPEC.md), with acceptance criteria AC1–AC6 |
| 3 · Code | [`AGENTS.md`](AGENTS.md), [`TASKS.md`](TASKS.md), plus the build: [`index.html`](index.html), [`planner.js`](planner.js), [`test.js`](test.js) |

## Try it

- **Use the app:** open `index.html` in any browser. There's nothing to install and no server.
- **Run the acceptance tests:** `node test.js` in this folder, or `node examples/finals-planner/test.js` from the kit root (Node 18+). Every check maps to an acceptance criterion in SPEC.md.

## Rebuild it yourself with an agent

The best way to learn the loop is to rebuild this example and compare. Copy this folder somewhere new and pick a level:

- **Guided:** delete `index.html` and `planner.js`, and keep `test.js` as your finish line.
- **Full loop:** also delete `test.js` and `TASKS.md`, so the agent has to plan and write the tests from the spec.

Then open a coding agent (for example OpenCode) in the new folder and run these prompts in order. Check each result before you move on.

| # | Prompt | Check before moving on |
|---|---|---|
| 1 | `Read SPEC.md and AGENTS.md. Don't write code yet: summarize the goal and the acceptance criteria, and ask me anything unclear.` | The summary matches the spec |
| 2 | `Write TASKS.md: small tasks in build order, each mapped to an acceptance criterion and a way to verify it. Wait for my OK.` | Every AC appears; logic comes before the page |
| 3 | `Implement task 1 only. Write or update the test for its AC first and show me it failing.` | A failing test that names the AC |
| 4 | `Make it pass with the smallest change, then run all the tests and paste the output.` | Real `PASS` output |
| 5 | `Review the diff for scope, secrets and leftovers, then commit with a Conventional Commits message that names the AC.` | `git log --oneline` shows one clean commit |
| 6 | Repeat prompts 3–5 for each remaining task, then: `Open index.html and walk me through each AC in the browser.` | You can see every AC working |

Compare your result with this reference build. It won't be identical, and that's fine, as long as every acceptance criterion passes.
