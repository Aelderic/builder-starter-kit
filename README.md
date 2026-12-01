# Builder Starter Kit

Go from *using* AI to *building* with it. This kit runs a four-step loop, and each step leaves a file that the next step, and your AI agent, can read:

**1 Idea → 2 Spec → 3 Code → 4 Prompt**

> Companion kit for the talk **"From Users to Builders"** by Anson Koh at the AKCSE YG Pan-Canadian AI Webinar, December 1, 2026.

**New here? Open [START-HERE.md](START-HERE.md).** Try the 10-minute walkthrough with no installs, then pick the 1-hour or weekend path to build your own project.

---

## The loop

| Step | You decide | File it leaves |
|---|---|---|
| **1 · Idea** | A problem you have every week, scoped to one weekend | `IDEA.md` |
| **2 · Spec** | What "done" means, as numbered acceptance criteria | `SPEC.md` |
| **3 · Code** | Small tasks the agent builds and proves one at a time | `AGENTS.md`, `TASKS.md`, code and tests |
| **4 · Prompt** | What worked, saved so you never retype it | Rules in `AGENTS.md`, your own skills |

## What's inside

```text
builder-starter-kit/
├── START-HERE.md            Read this first
├── CHEATSHEET.pdf           The loop on one printable page
├── 01-idea/
│   ├── IDEA.md              One-page idea brief + interview prompt
│   └── IDEA-BANK.md         24 student-sized project ideas + a 5-minute picker
├── 02-spec/
│   └── SPEC.md              Spec template: user stories, Must/Should/Won't, acceptance criteria
├── 03-code/
│   ├── AGENTS.md            Rules your coding agent reads every session
│   ├── TASKS.md             Plan template: tasks mapped to acceptance criteria
│   └── WORKFLOW.md          The build loop, test-first, git in 10 commands, getting unstuck
├── 04-prompt/
│   └── PROMPTS.md           Copy-paste prompts for every step
├── skills/                  Five Agent Skills (SKILL.md) that run the loop
│   ├── idea-to-spec/
│   ├── build-in-steps/
│   ├── review-before-commit/
│   ├── learn-as-you-build/
│   └── save-as-skill/
├── skill-zips/              The same skills as ZIPs, for QwenWork and the Claude apps
├── guides/
│   ├── BEST-PRACTICES.md    The industry habits behind the loop, with sources
│   ├── SAFETY.md            Academic integrity, privacy, secrets, safe installs
│   ├── SHIP-IT.md           Free hosting, README template, demo, resume bullet
│   ├── LEARNING-PATH.md     A free 4-week plan + Canadian hackathons this winter
│   ├── GLOSSARY.md          Plain-language definitions
│   └── FAQ.md               Questions students ask
├── examples/finals-planner/ A complete worked example: idea, spec, plan, app, tests
├── RESOURCES.md             Free tools, courses and references
├── .gitignore               Keeps local secrets and build files out of Git
└── .github/workflows/ci.yml Runs the example checks on pushes and pull requests
```

## Install the skills

The skills follow the open [Agent Skills](https://agentskills.io) standard, so they work in OpenCode, GitHub Copilot, Cursor, Claude Code, Codex and many more agents.

```bash
npx skills add .                            # from inside this kit folder
npx skills add Aelderic/builder-starter-kit  # from your own project folder
```

In QwenWork or the Claude apps, upload a ZIP from `skill-zips/`. Read every skill before you install it, including these.

## Free tools that work with this kit (checked November 30, 2026)

| Tool | Good for | Free path |
|---|---|---|
| [QwenWork](https://qwenwork.ai) | Idea and spec, docs, web pages | Free plan with daily bonus credits (limited-time offers; the international edition is in public beta) |
| [OpenCode](https://opencode.ai) | Coding agent in the terminal (MIT licence) | Free built-in models, no account needed; the model list rotates |
| [GitHub Copilot](https://docs.github.com/en/copilot) | Coding in VS Code, plus Copilot CLI | Copilot Free for everyone. The free Copilot Student plan exists, but new sign-ups have been paused since April 20, 2026 |
| [Antigravity CLI](https://antigravity.google/docs/getting-started) | Google's terminal agent | Free personal tier with weekly limits; it replaced Gemini CLI for personal accounts in June 2026 |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | Open-source terminal agent | Free to install; bring a model or API key (the free sign-in tier ended April 15, 2026) |
| [Kiro](https://kiro.dev) | Spec-driven IDE: requirements → design → tasks | Free tier with monthly credits |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Spec-driven development in any agent | Free and open source |

Free tiers change often. Check before you rely on one. More in [RESOURCES.md](RESOURCES.md).

## Why work this way?

Google's DORA research found that **AI is an amplifier**: it magnifies good engineering habits and bad ones. The loop builds in the habits that matter most (a testable spec, small batches, verification, version control and review), so AI makes you better rather than just faster. Details and sources: [guides/BEST-PRACTICES.md](guides/BEST-PRACTICES.md).

## Safety basics

- **Secrets stay out of prompts and repos.** Use `.env` (already in `.gitignore`) and environment variables.
- **You are the reviewer.** Read every diff and run the tests before you commit.
- **Coursework:** follow each course's AI policy and disclose your use when asked.
- **Install only what you've read,** whether it's a skill, an MCP server or a package.

More in [guides/SAFETY.md](guides/SAFETY.md).

## Run it as a club workshop (90 minutes)

1. **10 min:** walk through the loop with the FinalsPlanner example.
2. **20 min:** in pairs, pick an idea from the idea bank and write `IDEA.md` and `SPEC.md`.
3. **45 min:** build tasks 1–2 with any free agent, test-first.
4. **15 min:** each pair demos one passing acceptance criterion.

## License

[MIT](LICENSE). Use it, remix it, share it.
