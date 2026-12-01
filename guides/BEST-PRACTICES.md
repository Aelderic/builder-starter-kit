# BEST-PRACTICES.md: the industry habits behind the loop

Every step in this kit maps to how professional software teams work with AI in 2026. The tools change every few months. These habits don't.

Google's DORA research team surveyed nearly 5,000 technology professionals for its 2025 report and summed it up in one line: **AI is an amplifier.** It magnifies the strengths of teams with good practices and the problems of teams without them. So the best way to get more out of AI is to get better at the practices below.

---

## The ten practices at a glance

| # | Practice | Where it lives in this kit |
|---|---|---|
| 1 | Start from a real problem and a real user | `01-idea/IDEA.md`, `01-idea/IDEA-BANK.md` |
| 2 | Write the spec before the code | `02-spec/SPEC.md`, `idea-to-spec` skill |
| 3 | Make "done" testable | Acceptance criteria in `SPEC.md` |
| 4 | Work in small batches | `03-code/TASKS.md`, `build-in-steps` skill |
| 5 | Give the agent a check it can run | `examples/finals-planner/test.js`, `03-code/WORKFLOW.md` |
| 6 | Use version control as your safety net | `03-code/WORKFLOW.md`, `.github/workflows/ci.yml` |
| 7 | Review every diff | `review-before-commit` and `learn-as-you-build` skills |
| 8 | Keep rules and know-how in files, not chat | `03-code/AGENTS.md`, `skills/`, `save-as-skill` skill |
| 9 | Manage the context window | `03-code/WORKFLOW.md` |
| 10 | Treat security and integrity as part of the job | `guides/SAFETY.md`, `.gitignore` |

---

## 1. Start from a real problem and a real user
Build something you or people near you need every week. You'll know whether it works, and you'll keep going when it gets hard. DORA lists **user-centric focus** as one of seven capabilities that decide whether AI helps a team: without it, AI-assisted teams can simply move faster in the wrong direction. Paul Graham's classic advice points the same way: look for problems, preferably ones you have yourself.

## 2. Write the spec before the code
**Spec-driven development** has become the standard way to work with coding agents. GitHub's open-source Spec Kit, AWS's Kiro IDE and a 2026 DeepLearning.AI course with JetBrains all teach the same order: agree on what to build, plan it, break it into tasks, then implement. A one-page spec is the student-sized version.

## 3. Make "done" testable
Acceptance criteria (in Given / When / Then form, or EARS's "WHEN ..., THE SYSTEM SHALL ...") turn a vague request into a finish line that both you and the agent can check. In Stack Overflow's 2026 survey of more than 14,000 developers, the top answer for when they trust AI output was "when I can easily verify it" (48%). Acceptance criteria are what make it easy to verify.

## 4. Work in small batches
AI can produce hundreds of lines in seconds, and big changes are hard to review and test. DORA's AI Capabilities Model names **working in small batches** as one of the seven capabilities that amplify AI's benefits. Google's code review guide gives the reasons: small changes are reviewed faster and more thoroughly, are less likely to introduce bugs, and are simpler to roll back. One task, one test run, one commit.

## 5. Give the agent a check it can run
Agents tend to stop when the work *looks* done. Anthropic's best-practices guide for coding agents puts verification first in its advice: give the agent a check it can run, such as tests, a build, or a screenshot to compare against. And don't trust the feeling of speed: in METR's 2025 randomized study, experienced open-source developers took 19% longer with early-2025 AI tools, yet believed they had been faster. Evidence beats impressions.

## 6. Use version control as your safety net
DORA found that **strong version control practices** (frequent commits, easy rollback) are another of the seven capabilities. Commit after every verified step so any mistake is one `git revert` away, and write messages in [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) form so your history is readable. Continuous integration (CI) runs your tests on every push, so a broken change shows up as a red cross within minutes.

## 7. Review every diff
You are responsible for what you ship, whoever typed it. Google's code review standard says the point of review is to make sure the overall health of the code keeps improving. For you, that means reading every change, running the tests, and being able to explain each line. If you can't, ask the agent to teach you before you commit.

## 8. Keep rules and know-how in files, not chat
Instructions you keep retyping belong in files that any agent can read:
- **AGENTS.md** for project rules. It's used by more than 60,000 open-source projects.
- **Agent Skills** (`SKILL.md` folders) for step-by-step playbooks. More than 70 agent platforms support them.
- **MCP** (Model Context Protocol) to connect agents to apps and data.

All three are open standards now hosted by the Agentic AI Foundation at the Linux Foundation, so what you learn carries over between tools.

## 9. Manage the context window
Everything in a conversation (messages, files read, command output) shares the agent's limited working memory, and performance drops as it fills. Anthropic calls the context window the most important resource to manage. Use one task per session, point to specific files, keep `AGENTS.md` short, and let skills load detail only when needed.

## 10. Treat security and integrity as part of the job
OWASP's Top 10 for LLM Applications (2025) ranks **prompt injection** as the number one risk: text in a web page, file or issue can carry instructions that hijack an agent. The same list covers leaking sensitive information, risky dependencies and agents with too much power. Keep secrets out of prompts and repos (GitHub blocks pushes of known secret types to public repositories by default), install only skills and MCP servers you have read, and follow your course's AI policy. See [`SAFETY.md`](SAFETY.md).

---

## What stays the same when the tools change
Agents, models and free tiers will look different in six months. A clear problem, a testable spec, small verified steps, a clean history and a careful review will still be what separates software that works from software that only looks like it does.

## Sources
- DORA (Google Cloud). (2025). *State of AI-assisted Software Development* (nearly 5,000 respondents) and the *DORA AI Capabilities Model*. https://dora.dev/ai/capabilities-model/ · report PDF: https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf
- Anthropic. (2026). *Best practices for Claude Code.* https://code.claude.com/docs/en/best-practices
- GitHub. *Spec Kit.* https://github.com/github/spec-kit
- Amazon Web Services. *Kiro: Specs.* https://kiro.dev/docs/specs/
- DeepLearning.AI and JetBrains. (2026). *Spec-Driven Development with Coding Agents.* https://www.deeplearning.ai/short-courses/spec-driven-development-with-coding-agents/
- Stack Overflow. (2026). *2026 Developer Survey: AI.* https://survey.stackoverflow.co/2026/ai
- Becker, J., Rush, N., Barnes, E., & Rein, D. (2025). *Measuring the impact of early-2025 AI on experienced open-source developer productivity.* METR. https://arxiv.org/abs/2507.09089
- Google. *Engineering practices: Small CLs* and *The standard of code review.* https://google.github.io/eng-practices/
- *Conventional Commits 1.0.0.* https://www.conventionalcommits.org/en/v1.0.0/
- AGENTS.md. https://agents.md · Agent Skills. https://agentskills.io · Model Context Protocol. https://modelcontextprotocol.io
- Anthropic. (2026, October 22). *Donating Agent Skills to the Agentic AI Foundation.* https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation
- OWASP. (2025). *Top 10 for LLM Applications 2025.* https://genai.owasp.org/llm-top-10/
- GitHub Docs. *Push protection for users.* https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/push-protection-for-users
- Graham, P. (2012). *How to get startup ideas.* https://paulgraham.com/startupideas.html
