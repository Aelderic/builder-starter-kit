---
name: save-as-skill
description: Turns a prompt or multi-step workflow that worked in the current conversation into a reusable Agent Skill, a folder with a SKILL.md that follows the agentskills.io specification. Use when the user says "save this as a skill", "make this reusable", "turn this into a skill", or keeps repeating the same multi-step prompt across sessions.
license: MIT
metadata:
  author: Anson Koh
  version: "1.0"
---

# Save as skill

Package a workflow that worked so the user never has to retype it.

## Steps

1. **Find the workflow.** From the conversation, identify the steps, inputs and outputs that produced a good result. Ask the user to confirm which parts should be reusable and which were specific to this one case.
2. **Name it.** Use lowercase letters, numbers and single hyphens only, 64 characters at most, for example `weekly-report-writer`. The folder name must match the name exactly.
3. **Write the description** (1024 characters at most). Say what the skill does AND when to use it, including phrases a user would actually type. Agents read only this field to decide whether to load the skill, so be specific.
4. **Write the body** in Markdown:
   - Steps in order, one short instruction each.
   - The inputs the skill needs and where to find them.
   - The output: file names, sections, format.
   - Rules: what the agent must never do.
   - One short example if it helps.

   Keep it under about 500 lines. Move long reference material into a `references/` folder and templates into `assets/`.
5. **Save it** as `<name>/SKILL.md` in the project's skills folder, or tell the user where their agent looks for skills. With the open `skills` CLI they can also run `npx skills add ./<name>`.
6. **Test it.** Suggest one prompt for a fresh session that should trigger the skill, and one that should not.

## Template

~~~markdown
---
name: <skill-name>
description: <What it does>. Use when <situations and phrases that should trigger it>.
---

# <Title>

## Steps
1. ...
2. ...

## Output
...

## Rules
- ...
~~~

## Rules

- Never include secrets, API keys or personal data in a skill.
- Do not add steps the user did not use or agree to.
- Keep instructions short and imperative. Agents follow concise steps better than essays.
