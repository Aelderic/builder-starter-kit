# Offline eval lab for meeting notes

Grade the output of a feature that turns club meeting notes into draft action items. The six notes are synthetic. The scorer runs with Node.js 18+ using only local files.

## Run a baseline and a fix

From the kit folder, run:

```bash
node examples/meeting-notes-eval/score.js
node examples/meeting-notes-eval/score.js examples/meeting-notes-eval/passing.json
```

The default scores 4/6 and exits with a failure code. It invents a deadline and promotes a suggestion to an action. The second fixture scores 6/6 and passes. Both fixtures are hand-written examples of outputs.

## Score your own prompt

1. Copy only the `id` and `note` fields from [cases.json](cases.json) into a chat. Keep the expected answers out of the prompt.
2. Ask for a JSON object keyed by case ID. Each value is a list of objects with `task`, `owner`, and `due_date`. Extract only agreed work. Use short imperative task names and ISO dates. Set missing owners or dates to `null`. Return `[]` when there is no agreed work.
3. Save the raw JSON response as `candidate.json`. Run `node examples/meeting-notes-eval/score.js candidate.json`. Change one instruction and compare both runs on the same cases.
4. Read the failures. The scorer compares exact fields and ignores the order of action items. A correct paraphrase can fail this teaching rubric. In a real app, also review semantic correctness with a human and save holdout cases for the final check.

For your own feature, copy the [eval plan template](../../skills/evaluate-ai-feature/assets/EVAL.template.md).
