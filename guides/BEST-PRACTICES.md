# Best practices for the builder loop

| Habit | What to do | Use this |
|---|---|---|
| Start with a problem you can observe | Pick one user, one action, and a small demo you can finish. | [Idea brief](../01-idea/IDEA.md) |
| Write down “done” | Use numbered acceptance criteria, including at least one example of bad input. | [Spec template](../02-spec/SPEC.md) |
| Give the agent a small task | Specify the files, constraints, and evidence you need. Keep unrelated edits out of the diff. | [Task template](../03-code/TASKS.md) |
| Verify before committing | Run the checks yourself or inspect their output. For a UI change, walk through the affected flow. | [FinalsPlanner tests](../examples/finals-planner/test.js) |
| Review and record the change | Read the diff and commit the verified change with a clear subject. Write a short body when the reason or verification needs context. | [Coding workflow](../03-code/WORKFLOW.md) |
| Preserve useful context | Keep project rules in `AGENTS.md` and repeated procedures in skills. Point the agent to the files it needs for the current task. | [Rules template](../03-code/AGENTS.md) · [Skills](../START-HERE.md#install-a-skill) |
| Test AI output on examples | Save expected results and compare changes against the same cases. Review failures before you ship. | [Offline eval lab](../examples/meeting-notes-eval/README.md) |
| Protect data and permissions | Keep credentials out of Git and prompts. Review tools and dependencies, and use minimal access. | [Safety guide](SAFETY.md) |

[Research notes](RESEARCH-NOTES.md) explain the studies, their limits, and the sources behind these practices.
