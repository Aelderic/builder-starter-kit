# Start here

Use the loop from the webinar on a project you can finish.

**Idea → Spec → Code → Prompt**

On GitHub, choose **Use this template** to create your own repo, or [download the ZIP](https://github.com/Aelderic/builder-starter-kit/archive/refs/heads/main.zip) and extract it. Pick the path that fits your time.

## 10 minutes · Try the worked example

1. In your local copy, open `examples/finals-planner/index.html` in a browser. The app runs without an account or an install.
2. Add the sample exams below. Set **Start studying on** to **December 1, 2026** and **Max study hours per day** to **4**. Click **Generate plan** for a **54-hour** plan and try **Download .ics**.

   | Course | Exam date | Difficulty |
   |---|---|---|
   | CMPT 225 | December 10, 2026 | 3 |
   | MATH 232 | December 14, 2026 | 2 |
   | ECON 103 | December 16, 2026 | 1 |

3. Read the [FinalsPlanner spec](examples/finals-planner/SPEC.md). Change the daily cap and check that the new plan respects it (AC1).
4. If you have Node.js, run `node examples/finals-planner/test.js` from the kit folder. Expect `All 7 checks passed`.

## 1 hour · Build the first piece of your idea

Pick a tool from the [resource directory](RESOURCES.md#choose-a-tool). A chat can interview you and help write the spec. For file edits and terminal checks, open your project folder in a coding agent or do those steps yourself. Use the [prompt library](04-prompt/PROMPTS.md) or [install a skill](#install-a-skill).

1. **Idea (10 min)** — Pick a weekly problem from the [idea bank](01-idea/IDEA-BANK.md). Ask the agent to interview you one question at a time and fill in [IDEA.md](01-idea/IDEA.md).
2. **Spec (15 min)** — Write 4–8 checks in [SPEC.md](02-spec/SPEC.md), including how the app handles bad input. Read each one and decide how you would verify it.
3. **Code (30 min)** — Copy [AGENTS.md](03-code/AGENTS.md) to your project root, fill in the commands, and plan small tasks in [TASKS.md](03-code/TASKS.md). Build task 1, run the check, read the diff, and commit.
4. **Prompt (5 min)** — Save a useful project rule in `AGENTS.md`. If you repeat a procedure across projects, try the [save-as-skill](skills/save-as-skill/) skill.

## A weekend · Ship it

Finish your Must criteria, then use the [shipping guide](guides/SHIP-IT.md) to publish the project, write a README, and record a short demo. If your app calls a model, try the [offline eval lab](examples/meeting-notes-eval/) first and use the [agent and model guide](guides/AGENTS-AND-EVALS.md) to plan checks for your own feature.

## Install a skill

Read the skill first. With Node.js, run these from your project folder and choose the agent you use:

```bash
npx skills add Aelderic/builder-starter-kit --list
npx skills add Aelderic/builder-starter-kit --skill idea-to-spec
```

From inside a local copy of the kit, use `npx skills add . --list` to discover the local versions. In an app that imports skill ZIPs, choose a file from [skill-zips](skill-zips/).

| When you want to… | Skill |
|---|---|
| Turn a rough idea into a testable spec | [idea-to-spec](skills/idea-to-spec/) |
| Build a spec one task at a time | [build-in-steps](skills/build-in-steps/) |
| Reproduce, isolate, and fix a bug | [debug-systematically](skills/debug-systematically/) |
| Check a diff before committing | [review-before-commit](skills/review-before-commit/) |
| Understand generated code and practice it | [learn-as-you-build](skills/learn-as-you-build/) |
| Compare prompts or model outputs | [evaluate-ai-feature](skills/evaluate-ai-feature/) |
| Plan a model workflow with tools and permissions | [design-agent-workflow](skills/design-agent-workflow/) |
| Save a recurring workflow as a skill | [save-as-skill](skills/save-as-skill/) |

[Printable cheat sheet](CHEATSHEET.pdf) · [Four-week learning path](guides/LEARNING-PATH.md) · [Research notes](guides/RESEARCH-NOTES.md)
