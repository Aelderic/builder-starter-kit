# Start here

This is the hands-on webinar walkthrough. To browse skills, products, frameworks, prompts, or research, open the [resource index](README.md).

## 10 minutes · Try the worked example

1. [Download the kit ZIP](https://github.com/Aelderic/builder-starter-kit/archive/refs/heads/main.zip) and extract the whole folder. Open `examples/finals-planner/index.html` in your browser. Keep `planner.js` beside it. A browser is all you need.
2. Set **Start studying on** to **December 1, 2026** and **Max study hours per day** to **4**. If you’ve used the app before, remove any saved exams. Add these three, then click **Generate plan**.

   | Course | Exam date | Difficulty |
   |---|---|---|
   | CMPT 225 | December 10, 2026 | 3 |
   | MATH 232 | December 14, 2026 | 2 |
   | ECON 103 | December 16, 2026 | 1 |

3. Look for **Planned 54 study hours**. Try **Download .ics**. Lower the daily cap and generate again. Does each day respect the new limit? That’s the first acceptance criterion (AC1) in the [worked spec](examples/finals-planner/SPEC.md).
4. For an optional terminal check, open a terminal in the extracted kit folder and run `node examples/finals-planner/test.js`. Expect `All 7 checks passed`. For the terminal exercises, use a current [Node.js LTS release](https://nodejs.org/en/download).

## 1 hour · Build the first piece of your idea

Create a folder for **your project**. Copy [IDEA.md](01-idea/IDEA.md), [SPEC.md](02-spec/SPEC.md), [AGENTS.md](03-code/AGENTS.md), and [TASKS.md](03-code/TASKS.md) side by side into it. Open that folder in your coding agent. In a browser chat such as ChatGPT or Claude, paste the relevant template and save the answer to the matching file yourself. [Choose a tool](RESOURCES.md#choose-a-tool).

1. **Idea (10 min).** Pick one weekly problem from the [idea bank](01-idea/IDEA-BANK.md). Ask who has it, how they handle it today, and what success would look like. Save the answers in `IDEA.md`.
2. **Spec (15 min).** Write 4–8 observable checks in `SPEC.md`. Include one bad input. Decide how you’ll test each check.
3. **Code (30 min).** Fill in your run and test commands in `AGENTS.md`. Ask your agent, “Read SPEC.md and AGENTS.md. Plan small tasks in TASKS.md. For task 1, tell me which criterion it covers and how we’ll check it.” Review the plan, build task 1, and run its check. If you use Git, review and commit that change.
4. **Prompt (5 min).** Save one project rule that would help with the next task. The [prompt library](04-prompt/PROMPTS.md) has examples for debugging, reviewing, and explaining a change.

To keep your work on GitHub, **Use this template → Create a new repository** makes a copy under your account. [Clone that repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) to edit it locally and push your commits.

## A weekend · Ship it

Finish the Must criteria and follow the [shipping guide](guides/SHIP-IT.md). If your feature calls a model, run the [offline eval lab](examples/meeting-notes-eval/README.md) and adapt its checks to your own feature.

## Run a club workshop

For a 90-minute session, spend 10 minutes on FinalsPlanner, 20 on an idea and a spec, 45 building and verifying one task, and 15 on demos. Ask each pair to show one acceptance criterion passing.

## Install a skill

Read the instructions for the job you want. You can paste them into a chat. The commands below install a workshop skill. To install one in a supported coding agent, run these commands from your project folder and select your agent when prompted.

```bash
npx skills add Aelderic/builder-starter-kit --list
npx skills add Aelderic/builder-starter-kit --skill idea-to-spec
```

For example, ask “Use idea-to-spec to interview me about a project for my student club.”

Browse [the skill directory](skills/README.md) for the eight workshop skills and creator-maintained skills for slides, UI, testing, and data.

[Printable cheat sheet](CHEATSHEET.pdf) · [Four-week learning path](guides/LEARNING-PATH.md)
