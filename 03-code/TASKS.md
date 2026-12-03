# Task plan · [Project name] v0.1

After you agree on SPEC.md, plan 3–8 tasks you can verify one at a time. Replace the sample rows. The [completed FinalsPlanner plan](https://github.com/Aelderic/builder-starter-kit/blob/main/examples/finals-planner/TASKS.md) shows how tasks map to criteria.

| Task | Criterion | How to verify | Status |
|---|---|---|---|
| Reject an exam on the study start date | AC6 | Run the invalid-date test and check for a readable error | To do |
| Keep each day within its study cap | AC1 | Generate a plan capped at four hours and check the daily totals | To do |
| [Next small task] | [AC number] | [Test command or manual action and expected result] | To do |

Put uncertain behavior early enough to test it. Give every Must criterion a task and a check. Split a task when its changes would be easier to review separately.

## Finish a task

- [ ] Run its check and the relevant tests. Record the result. Leave a criterion pending if a required manual check still needs doing.
- [ ] Review each changed file, including new ones. Explain the change in your own words.
- [ ] Mark the task verified, stage the task and its plan update, and read the staged diff.
- [ ] Commit the verified work together. For a change with multiple design options, add a short body explaining your choice.
