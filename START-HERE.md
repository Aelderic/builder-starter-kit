# Start here

This kit turns the loop from the talk into files you can use tonight:

**1 Idea → 2 Spec → 3 Code → 4 Prompt**

On GitHub, choose **Use this template** to create your own repo, or [download the ZIP](https://github.com/Aelderic/builder-starter-kit/archive/refs/heads/main.zip) and extract it. Pick the path that fits the time you have.

---

## Path A · 10 minutes: see the loop work

1. In your downloaded or cloned kit, open `examples/finals-planner/index.html` in a browser. The app runs locally without an account or an install.
2. To reproduce the webinar example, add these exams and set **Start studying on** to **December 1, 2026** and **Max study hours per day** to **4**. Click **Generate plan** to see a **54-hour** plan, then try **Download .ics**.

   | Course | Exam date | Difficulty |
   |---|---|---|
   | CMPT 225 | December 10, 2026 | 3 |
   | MATH 232 | December 14, 2026 | 2 |
   | ECON 103 | December 16, 2026 | 1 |

3. Read the acceptance criteria (AC1–AC6) in the [FinalsPlanner spec](examples/finals-planner/SPEC.md). Change the daily cap and generate again to see AC1 in action.
4. If you have Node.js, run the tests from the kit folder:
   ```bash
   node examples/finals-planner/test.js
   ```
   Expect `All 7 checks passed`, including checks for the six acceptance criteria and for input validation.

## Path B · 1 hour: run the loop on your own idea

You need one AI tool. All of these have a free path (details and links in [RESOURCES.md](RESOURCES.md)):

| If you want... | Use | Set it up |
|---|---|---|
| Nothing to install | QwenWork (web) | Sign up, then upload a skill ZIP from [`skill-zips/`](skill-zips/) |
| An agent in your terminal | OpenCode | `curl -fsSL https://opencode.ai/install \| bash`, then run `opencode` in your project folder |
| An agent in VS Code | GitHub Copilot (Copilot Free) | Sign in to GitHub Copilot in VS Code and switch the chat to Agent mode |

For this path, [install the skills](#install-the-skills) or use the [copy-paste prompts](04-prompt/PROMPTS.md) at each step.

Then run the four steps:

1. **Idea (10 min).** No idea yet? Pick one from [`01-idea/IDEA-BANK.md`](01-idea/IDEA-BANK.md). Then ask your agent:
   `Use the idea-to-spec skill. My idea: <one sentence>.`
   If your tool has no skills, paste the interview prompt from [`01-idea/IDEA.md`](01-idea/IDEA.md) instead.
2. **Spec (15 min).** Answer the agent's questions one at a time. You should end up with `IDEA.md` and a `SPEC.md` with 4–8 numbered acceptance criteria. Read each one and ask yourself: *could I check this by running the app?*
3. **Code (30 min).** Copy [`03-code/AGENTS.md`](03-code/AGENTS.md) to your project folder and fill in the blanks. Then:
   `Use the build-in-steps skill on SPEC.md. Plan first and wait for my OK.`
   Approve the plan, let it build **task 1 only**, and ask for evidence that it works.
4. **Prompt (5 min).** Save what worked. An instruction you keep repeating goes in `AGENTS.md`. A workflow you'll reuse becomes a skill:
   `Use save-as-skill to turn what we just did into a skill.`

## Path C · This weekend: ship it

Finish every Must criterion in your spec, then follow [`guides/SHIP-IT.md`](guides/SHIP-IT.md): put it online for free with GitHub Pages, write a README, and record a 60-second demo.

---

## Install the skills

The five skills in [`skills/`](skills/) follow the open [Agent Skills](https://agentskills.io) standard, so the same files work in OpenCode, GitHub Copilot, Cursor, Claude Code, Codex and many other agents.

```bash
# From inside this kit folder (needs Node.js):
npx skills add .

# From your own project folder, install from GitHub:
npx skills add Aelderic/builder-starter-kit
```

In QwenWork or the Claude apps, upload a ZIP from [`skill-zips/`](skill-zips/) instead. Read any skill before you install it, including these ones.

| Skill | Use it when you want to... |
|---|---|
| `idea-to-spec` | turn a rough idea into `IDEA.md` and a testable `SPEC.md` |
| `build-in-steps` | build from `SPEC.md` one small, verified task at a time |
| `review-before-commit` | check a change against the spec, the tests and basic safety rules before you commit |
| `learn-as-you-build` | understand the code your agent wrote, with plain explanations and quick check questions |
| `save-as-skill` | turn a workflow that worked into your own reusable skill |

## What's in the kit

| Folder | What it's for |
|---|---|
| [`01-idea/`](01-idea/) | `IDEA.md` template and an idea bank of 24 student-sized projects |
| [`02-spec/`](02-spec/) | `SPEC.md` template with acceptance criteria and a ready check |
| [`03-code/`](03-code/) | `AGENTS.md` and `TASKS.md` templates, plus `WORKFLOW.md`: the build loop, git and debugging |
| [`04-prompt/`](04-prompt/) | `PROMPTS.md`: a copy-paste prompt library for every step |
| [`skills/`](skills/) | Five Agent Skills that run the loop (ZIPs in [`skill-zips/`](skill-zips/)) |
| [`guides/`](guides/) | Best practices, safety, shipping, a 4-week learning path, glossary and FAQ |
| [`examples/finals-planner/`](examples/finals-planner/) | A complete worked example: idea, spec, plan, app and tests |
| [`CHEATSHEET.pdf`](CHEATSHEET.pdf) | The whole loop on one printable page |
| [`RESOURCES.md`](RESOURCES.md) | Free tools, courses and references, checked November 30, 2026 |

## Three rules worth remembering

1. **No spec, no code.** Acceptance criteria are how you check what the AI built.
2. **Small steps, with evidence.** One task, one test run, one commit.
3. **You own what you ship.** Read every diff, keep secrets out of prompts and repos, and follow your course's AI policy. See [`guides/SAFETY.md`](guides/SAFETY.md).
