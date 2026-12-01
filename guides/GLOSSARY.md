# GLOSSARY.md: plain-language definitions

| Term | Meaning |
|---|---|
| **Acceptance criterion (AC)** | One testable statement of what "done" means, e.g. "Given a 4-hour cap, when I generate a plan, then no day has more than 4 hours." Numbered AC1, AC2, ... in `SPEC.md`. |
| **Agent (AI coding agent)** | An AI tool that can read files, run commands and edit code in a loop until a task is done, e.g. OpenCode, GitHub Copilot's agent mode, Claude Code. |
| **AGENTS.md** | An open-format file of project rules that coding agents read at the start of every session: commands, conventions, guardrails. |
| **API key** | A secret password that lets your code use a paid or limited service. Keep it in `.env`, never in code or prompts. |
| **Branch** | A separate line of work in git, so you can experiment without touching your working version. |
| **CI (continuous integration)** | Automatically running your tests on every push. This kit's CI uses GitHub Actions. |
| **Commit** | A saved snapshot of your project with a message explaining what changed and why. |
| **Context window** | The agent's working memory for one conversation: your messages, files it read and command output. When it fills up, quality drops. |
| **Conventional Commits** | A simple format for commit messages, e.g. `feat: add export (AC3)` or `fix: handle empty input (AC5)`. |
| **Diff** | The exact lines that changed. Read it before every commit (`git diff`). |
| **EARS** | Easy Approach to Requirements Syntax: requirements written as "WHEN <trigger>, THE SYSTEM SHALL <response>". Used by Kiro. |
| **Given / When / Then** | A format for acceptance criteria from behaviour-driven development (BDD): the starting situation, the action, the expected result. |
| **Hallucination** | When an AI states something false with confidence, like a function or package that doesn't exist. |
| **LLM (large language model)** | The kind of AI model behind chat assistants and coding agents. |
| **MCP (Model Context Protocol)** | An open standard for connecting AI agents to apps and data, like a USB-C port for AI. |
| **MCP server** | A small program that gives an agent access to one app or data source (GitHub, a calendar, a database) through MCP. |
| **MoSCoW** | A way to prioritise scope: **M**ust, **S**hould, **C**ould, **W**on't. This kit uses Must / Should / Won't. |
| **Prompt** | The instructions you give an AI. Strong prompts state the goal, context, constraints, output format and how to check the result. |
| **Prompt injection** | Hidden or untrusted text (in a web page, file or email) that tries to give your agent instructions. OWASP's number one LLM risk. |
| **Pull request (PR)** | A proposed change on GitHub that others can review before it's merged. |
| **Repository (repo)** | A project folder tracked by git, often hosted on GitHub. |
| **Secret** | Anything that grants access: API keys, tokens, passwords. Never commit or paste one. |
| **Skill (Agent Skill)** | A folder with a `SKILL.md` file: step-by-step know-how an agent loads only when a task matches its description. An open standard supported by many tools. |
| **Spec (specification)** | A short document that says what to build and how you'll know it's done. Here, `SPEC.md`. |
| **Spec-driven development** | Agreeing on a written spec, then a plan, then tasks, before an agent writes code. |
| **Test** | Code that checks other code, printing pass or fail. Tests are how an agent proves an AC is met. |
| **Token** | The small chunks of text a model reads and writes. Usage limits and context windows are measured in tokens. |
| **User story** | A need written from the user's view: "As a <user>, I want <action> so that <outcome>." |
| **Version control** | Tracking every change to your code over time, so you can review, share and undo. Git is the standard tool. |
| **Vibe coding** | Building by prompting an AI and accepting whatever it produces without reading or checking it. Fun for prototypes, risky for anything that matters. |
