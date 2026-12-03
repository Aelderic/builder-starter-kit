# WORKFLOW.md: building with a coding agent

The agent does most of the typing. You steer, and you check. This is the loop professional teams use, scaled down to one person and one weekend.

---

## The build loop

| Step | Ask the agent | What you check |
|---|---|---|
| **Explore** | "Read SPEC.md, AGENTS.md and the code. Don't write code yet. Summarize the goal, the ACs and anything unclear." | The summary matches your spec. Fix misunderstandings now, while they're cheap. |
| **Plan** | "Write TASKS.md: small tasks in build order, each mapped to an AC and a way to verify it. Wait for my OK." | Tasks are small and ordered, and every Must criterion appears somewhere. |
| **Build** | "Implement task 1 only. Write the test for its AC first and show me it failing." | The diff touches only what task 1 needs. |
| **Verify** | "Run all the tests and paste the exact command and output." | Real output, not "it should work". Try the app yourself too. |
| **Commit** | "Commit with a Conventional Commits message that names the AC." | `git log --oneline` reads like the story of your project. |

Then go back to **Build** for the next task. One task per loop.

## Give the agent a check it can run

Agents tend to stop when the work *looks* done. A test, a build or a screenshot to compare gives them, and you, a real finish line. Anthropic's best-practices guide for coding agents calls this the difference between a session you have to watch and one you can walk away from.

**Test-first in four prompts**
1. `Write a test for AC2 from SPEC.md. Don't implement anything yet.`
2. `Run it and show me that it fails.` (A test that passes before the code exists isn't testing anything.)
3. `Now write the smallest change that makes it pass.`
4. `Run all the tests again and show me the output.`

No test framework yet? A plain script that prints `PASS` or `FAIL` for each criterion is enough. See `examples/finals-planner/test.js`.

For anything visual, ask for a screenshot, or open the page and click through each criterion yourself.

## Read every diff before you commit

- [ ] Does it do the task, and only the task?
- [ ] Can I explain every line? If not, ask: `Explain this diff line by line`, or use the `learn-as-you-build` skill.
- [ ] Did it add a dependency? Check that the package really exists, is widely used and is maintained. Attackers register look-alike package names that AI tools sometimes invent.
- [ ] Any secrets, personal data or leftovers (debug prints, commented-out code, TODOs)?
- [ ] Do **all** the tests still pass, not just the new one?

The `review-before-commit` skill runs this checklist for you. Read its answers; don't just accept them.

## Git in 10 commands

```bash
git init                         # start tracking this folder
git status                       # what changed since the last commit?
git diff                         # read the exact changes (do this before every commit)
git add <file>                   # stage only the files for this task
git commit -m "feat: block study on exam day (AC2)"
git log --oneline                # your history, one line per commit
git switch -c try-dark-mode      # experiment safely on a new branch
git restore <file>               # throw away uncommitted changes to a file
git revert <commit>              # undo a commit safely (adds a new commit)
git push                         # back up to GitHub
```

**Commit messages** follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `type: what changed (ACn)`.

| Type | Use it for | Example |
|---|---|---|
| `feat` | a new feature | `feat: export plan as .ics (AC3)` |
| `fix` | a bug fix | `fix: skip study blocks on exam day (AC2)` |
| `test` | adding or fixing tests | `test: cover past exam dates (AC6)` |
| `docs` | README, comments, specs | `docs: add screenshots to README` |
| `refactor` | same behaviour, cleaner code | `refactor: split makePlan into helpers` |
| `chore` | setup and housekeeping | `chore: add CI workflow` |

Small commits with clear messages let you, a teammate or the agent find exactly when something broke and roll it back.

## When the agent gets stuck

- **Two-strikes rule.** If the same fix fails twice, stop. Every failed attempt stays in the conversation and makes the next guess worse.
- **Save work before undoing it.** Run `git status` and `git diff`, then stash or commit anything you want to keep. Use `git restore <file>` only for edits you intend to discard and `git revert <commit>` to undo a shared commit.
- **Start fresh.** Open a new session (`/clear` in most terminal agents) and write a better prompt: what you expected, what happened, the exact error, steps to reproduce, and what you already tried.
- **Hypotheses before fixes.** `List 3 likely causes, ranked, and how to test each. Don't change any code yet.`
- **Reproduce first.** `Write a failing test that shows this bug, then fix it.`

## Manage the context window

The **context window** is the agent's working memory: every message, every file it read, every command output. When it fills up, agents start to forget earlier instructions and make more mistakes.

- One task per session. Clear or compact the conversation between tasks.
- Point at specific files (`@SPEC.md`) instead of saying "look at the project".
- Keep `AGENTS.md` short: rules, not essays.
- Put long how-to material in skills, which load only when the task needs them.

## Continuous integration (CI)

This kit includes [`.github/workflows/ci.yml`](../.github/workflows/ci.yml). GitHub Actions runs both examples on pushes and pull requests. For your own project, replace the example commands with your checks.

---

### Sources
- Anthropic. *Best practices for Claude Code* (explore, plan, code, commit; verification; context management). https://code.claude.com/docs/en/best-practices
- DORA (Google Cloud). *2025 State of AI-assisted Software Development* and the *DORA AI Capabilities Model*: strong version control and working in small batches amplify AI's benefits. https://dora.dev/ai/capabilities-model/
- Google. *Small CLs*, from Google's engineering practices. https://google.github.io/eng-practices/review/developer/small-cls.html
- *Conventional Commits 1.0.0.* https://www.conventionalcommits.org/en/v1.0.0/
- MIT. *The Missing Semester of Your CS Education*: Version Control and Git. https://missing.csail.mit.edu/2026/
