---
name: save-as-skill
description: Turn a successful repeated workflow into an Agent Skill with a clear trigger, steps, and output. Use when a user asks to save a workflow or prompt as a reusable skill.
license: MIT
metadata:
  author: Anson Koh
  version: "1.1"
---

# Save a workflow as a skill

1. Identify the inputs, steps, result, and check that made the workflow useful. Replace case-specific details with parameters. Keep secrets and private examples out of the package.
2. Choose a name of 1–64 lowercase letters, digits, and single hyphens. Start and end with a letter or digit. Give the folder and its `name` field the same name.
3. Write `SKILL.md`. Its name and description help compatible agents discover the skill. Use the description (at most 1,024 characters) to identify the job and when someone would request it. [Agent Skills specification](https://agentskills.io/specification)
4. Keep the body short. List the inputs, steps, expected output, and a way to verify it. Include bundled templates in `assets/` and link them from the instructions. Credit any reused material and preserve applicable license notices.
5. Save the folder in the requested location. For a kit-style layout, run `npx skills add . --list` from the repository root to check discovery. Try a matching request in a fresh session and inspect the result. Also try an unrelated request to check the scope.

## Minimal example

~~~markdown
---
name: summarize-club-minutes
description: Extract agreed actions from club meeting notes. Use when a club officer wants a draft for human review.
---

# Summarize club minutes

Read the supplied notes. List each agreed task, its owner, and its due date.
Leave unknown fields blank. Ask the officer to verify each item against the notes.
~~~
