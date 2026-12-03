# Agent skills directory

A skill gives an AI tool instructions for a particular job. Start with the result you want, then open the creator’s instructions to see the inputs, steps, and any scripts or permissions involved.

## Skills from their creators

| I want to… | Skill and original creator |
|---|---|
| Improve a web interface’s spacing, hierarchy, and visual consistency | [Impeccable — Paul Bakaus and contributors](https://github.com/pbakaus/impeccable/blob/main/.claude/skills/impeccable/SKILL.md). The project credits [Anthropic’s frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) as its starting point. |
| Turn research notes into a talk with clear claims and cited figures | [Academic Presentations — Gabberflast](https://github.com/Gabberflast/academic-pptx-skill/blob/main/SKILL.md). This guided the webinar deck’s structure. |
| Create or edit an actual PowerPoint or Google Slides deck | For a `.pptx` file, use [PowerPoint — Anthropic](https://github.com/anthropics/skills/blob/main/skills/pptx/SKILL.md). For an existing native Google Slides deck or template, see [Google Slides — OpenAI](https://github.com/openai/plugins/blob/main/plugins/google-drive/skills/google-slides/SKILL.md). |
| Fix slow rendering or sequential data fetching in a React app | [React Best Practices — Vercel Engineering](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md). Pick a rule that matches a measured problem. |
| Check a browser workflow and capture what happened | [Playwright CLI — Microsoft’s Playwright team](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/tools/skills/playwright-cli/SKILL.md). Try a form submission, inspect the result, and save a screenshot. |
| Drive a code change with a failing test | [Test-Driven Development — Jesse Vincent and the Superpowers team at Prime Radiant](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md). |
| Inspect data before building with it | For dataset splits, sample rows, and statistics, see [Dataset Viewer — Hugging Face](https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md). For a workbook and its formulas, see [Spreadsheets — Anthropic](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md). |
| Make a short demo video with React | [Remotion Agent Skills — Remotion](https://www.remotion.dev/docs/agents/skills). Use them for composition and timing in a Remotion project. |

These links go to the maintained originals. Check each project’s requirements and license before reusing its work. For wider discovery, Vercel’s directory reports installs through its CLI, which is one signal of interest. [Skills directory](https://www.skills.sh/) · [How the directory works](https://www.skills.sh/docs)

## Workshop skills by Anson Koh

These eight skills are included as readable Markdown under the [kit’s MIT license](../LICENSE). Open the instructions and try them in a chat, or [install one in a compatible agent](../START-HERE.md#install-a-skill).

| Job | Open the instructions |
|---|---|
| Decide what to build | [Idea to spec](idea-to-spec/SKILL.md) · [Design an agent workflow](design-agent-workflow/SKILL.md) |
| Implement and debug | [Build in steps](build-in-steps/SKILL.md) · [Debug systematically](debug-systematically/SKILL.md) |
| Check your work | [Review before commit](review-before-commit/SKILL.md) · [Evaluate an AI feature](evaluate-ai-feature/SKILL.md) |
| Learn and reuse | [Learn as you build](learn-as-you-build/SKILL.md) · [Save a workflow as a skill](save-as-skill/SKILL.md) |
