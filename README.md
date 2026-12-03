# Builder Starter Kit

Build a small project with an AI coding agent, then learn how to check and ship it. This kit is for students and first-time builders. It follows four steps from Anson Koh's **From Users to Builders** webinar for AKCSE YG.

**Idea → Spec → Code → Prompt**

## Start here

1. Get a copy with **Use this template** on GitHub, or [download the ZIP](https://github.com/Aelderic/builder-starter-kit/archive/refs/heads/main.zip) and extract it.
2. Open [START-HERE.md](START-HERE.md) and try the **10-minute walkthrough**. Run FinalsPlanner in your browser and reproduce the 54-hour study plan from the talk.
3. When you're ready to build, try the **one-hour** path or follow the [four-week learning plan](guides/LEARNING-PATH.md). Keep the [one-page cheat sheet](CHEATSHEET.pdf) handy.

## What you can use

| To… | Open |
|---|---|
| Find a project and define “done” | [Idea bank](01-idea/IDEA-BANK.md) · [Spec template](02-spec/SPEC.md) |
| Give an agent a task it can verify | [Project rules](03-code/AGENTS.md) · [Task plan](03-code/TASKS.md) · [Prompt library](04-prompt/PROMPTS.md) |
| See a complete build | [FinalsPlanner app, spec, and tests](examples/finals-planner/) |
| Compare AI outputs before changing a prompt | [Offline meeting-notes eval lab](examples/meeting-notes-eval/) |
| Build a feature that uses a model or connects to tools | [Agent and model guide](guides/AGENTS-AND-EVALS.md) |
| Review, ship, and learn | [Best practices](guides/BEST-PRACTICES.md) · [Safety](guides/SAFETY.md) · [Shipping guide](guides/SHIP-IT.md) · [Research notes](guides/RESEARCH-NOTES.md) |

## Free starting points

For planning in a browser, try [ChatGPT](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq), [Claude](https://claude.com/pricing), or [QwenWork](https://qwenwork.ai/pricing). To edit a repo and run tests with an agent, look at [Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans), or [OpenCode](https://opencode.ai/docs/models/). Check current usage and plan limits before you choose.

[Browse the resource directory](RESOURCES.md) for presentation tools, Impeccable for UI design, courses, and source credits.

## Use a skill

The kit's [eight skills](skills/) follow the open [Agent Skills specification](https://agentskills.io/specification). They cover ideas, building, debugging, reviewing, learning, evaluating AI output, planning agent workflows, and saving a workflow for reuse.

From your project folder with Node.js installed, list the skills or install one to try:

```bash
npx skills add Aelderic/builder-starter-kit --list
npx skills add Aelderic/builder-starter-kit --skill idea-to-spec
```

Use the [ZIP packages](skill-zips/) if your tool imports skills that way. You can also use the [prompts](04-prompt/PROMPTS.md) in any chat.

## Run it as a club workshop

Spend 10 minutes on FinalsPlanner, 20 on an idea and a spec, 45 on the first verified task, and 15 on demos. Ask each pair to show a passing acceptance criterion.

[MIT license](LICENSE)
