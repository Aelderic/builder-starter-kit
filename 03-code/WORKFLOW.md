# Build one verified task at a time

Start with `SPEC.md`, `AGENTS.md`, and `TASKS.md` together in your project folder. An **acceptance criterion** (AC) is one observable result you’ve agreed the project must deliver.

| Step | Ask the agent | Check it yourself |
|---|---|---|
| Explore | “Read the spec and project rules. Summarize the goal and what’s unclear.” | Does the summary describe your intended user and outcome? |
| Plan | “Map each Must criterion to a small task and a command or manual check in TASKS.md.” | Could you run each check and recognize success? |
| Build | “Implement task 1. For a bug, show a failing example before fixing it.” | A failing test should expose the behavior you care about. If it already passes, investigate why. |
| Verify | “Run the task check and the existing tests. Report which checks still need a person.” | Inspect the result. For a UI change, try the flow, including an empty or invalid input. |
| Commit | “Record the verified task in TASKS.md, review the files, and commit this change.” | The commit includes the implementation, its checks, and the task update. |

The [FinalsPlanner tests](../examples/finals-planner/test.js) show how far a plain script can take you. Its [calendar import check](../examples/finals-planner/README.md) shows when a real application is part of the test.

## Review what will be committed

In a Git repository, use the following commands as you review. The filenames and commit message are examples.

```bash
git status --short                  # Lists staged, unstaged, and new files
git diff                            # Shows unstaged edits to tracked files
git add -- planner.js test.js TASKS.md  # Stages the named files for this task
git diff --staged                   # Shows exactly what the next commit will contain
git commit -m "fix: skip study blocks on exam day (AC2)"
git log -1 --oneline
```

Open newly listed files before staging them. Check that the files belong to the task, sensitive values are absent, and new dependencies come from the expected publisher. Review anyone else’s edits before staging a shared file. Use `git add -p` to select individual changes in a tracked file.

`feat`, `fix`, `test`, and `docs` are useful commit types. Add a short body when the reason for the change would be hard to recover from the diff. [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) · [Google Engineering Practices on small changes](https://google.github.io/eng-practices/review/developer/small-cls.html)

## When a fix fails

1. Record the smallest input, the expected result, the actual result, and the error. Remove secrets from the example.
2. Ask for one likely cause and a check that could rule it out. Run the check before trying another edit. The [debugging skill](../skills/debug-systematically/SKILL.md) walks through this.
3. If you start a fresh session, give it the relevant files, reproduction steps, and what you already tested. Keep durable project rules in `AGENTS.md`.
4. To undo a shared commit, `git revert` records a new commit. For an unstaged edit you intend to discard, `git restore -- filename` restores that tracked file from the index. Inspect both diffs and save work you need first. [Git restore](https://git-scm.com/docs/git-restore) · [Git revert](https://git-scm.com/docs/git-revert)

## Run checks on GitHub

The kit’s [GitHub Actions workflow](../.github/workflows/ci.yml) runs both worked examples and checks the skill downloads on pushes and pull requests. Look under **Actions**, open the run for your commit, and read the failing step if a check turns red. In your own project, use the commands that verify your own spec.

If you adapt the kit’s skills, run `python3 scripts/package_skills.py` from the kit root after editing. It refreshes the ZIPs, license notices, and the idea skill’s copies of the project templates. Run it with `--check` to verify them.

[Copy-paste prompts](../04-prompt/PROMPTS.md) · [Research on small tasks and verification](../guides/RESEARCH-NOTES.md)
