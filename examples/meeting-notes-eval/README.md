# Offline eval lab for meeting notes

Can a prompt extract agreed action items without inventing deadlines? This lab has six synthetic meeting notes, two sets of sample answers, and a local scorer. Run it from the kit’s top-level folder with Node.js. The first exercise needs no API key.

## Run a baseline and a fix

```bash
node examples/meeting-notes-eval/score.js
node examples/meeting-notes-eval/score.js examples/meeting-notes-eval/passing.json
```

The first command deliberately scores **4/6** and exits with a failure code. One failure assigns a deadline nobody agreed on, and the other turns a suggestion into a commitment. The second set of answers scores **6/6**. Both are hand-written so you can reproduce the comparison.

## Score your own prompt

1. Print just the inputs from [cases.json](cases.json). Copy the output into a chat with the instruction below.

   ```bash
   node -e "const cases = require('./examples/meeting-notes-eval/cases.json'); console.log(JSON.stringify(cases.map(({id, note}) => ({id, note})), null, 2))"
   ```

2. Ask the model, “Return a JSON object keyed by case ID. For each note, list only agreed work. Give each item a short imperative `task`, an `owner`, and an ISO `due_date` (YYYY-MM-DD). Use `null` for missing owners or dates and `[]` for no agreed work.”
3. Save the JSON response without code fences as `candidate.json` in the kit’s top-level folder. Run `node examples/meeting-notes-eval/score.js candidate.json`. Change one instruction and compare the two runs on the same inputs.

The scorer checks the fields exactly and ignores item order. A correct paraphrase can fail. For a real feature, have someone review those disagreements and keep separate examples for a final check. [Eval plan template](../../skills/evaluate-ai-feature/assets/EVAL.template.md)
