# RESOURCES.md

Free and open resources for every step of the loop, plus courses, programs and the research behind the talk. Links were checked on **November 30, 2026**. Free tiers change often, so double-check before you rely on one.

**Short on time?** Start with the items marked ★.

---

## Tools with a free path

| Tool | What it is | Free path | Link |
|---|---|---|---|
| ★ OpenCode | Open-source terminal coding agent (MIT), also desktop and IDE | Free built-in models with no account needed. The list rotates and has usage limits. You can also bring your own key | https://opencode.ai/docs |
| ★ GitHub Copilot | Code completion, chat and agent mode in VS Code and JetBrains, plus Copilot CLI | **Copilot Free** is open to everyone. Verified students can get the free **Copilot Student** plan, but GitHub paused new sign-ups for it on April 20, 2026, so check the current status | https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students |
| QwenWork | Alibaba's AI work agent (web and desktop): docs, research, web pages, Skills, connectors | Free plan with sign-up and daily bonus credits (limited-time offers). The international edition is in public beta | https://qwenwork.ai · docs: https://docs.qwenwork.ai |
| Antigravity CLI (`agy`) | Google's agent platform and terminal agent | Free personal tier with weekly limits (personal Google account, 18+, supported countries). It replaced Gemini CLI for personal accounts on June 18, 2026 | https://antigravity.google/docs/getting-started |
| Qwen Code | Open-source terminal coding agent | Free to install, but you bring a model: an API key (Alibaba Cloud Model Studio, OpenRouter, ...) or a local model. The free OAuth tier ended April 15, 2026 | https://github.com/QwenLM/qwen-code |
| Kiro | AWS's spec-driven agentic IDE: `requirements.md` → `design.md` → `tasks.md` | Free tier with a monthly credit allowance | https://kiro.dev |
| ★ GitHub Student Developer Pack | Free GitHub Pro plus partner offers for verified students | Free while you're a verified student | https://education.github.com/pack |

**Install OpenCode** (macOS/Linux; on Windows use WSL, Scoop or Chocolatey):
```bash
curl -fsSL https://opencode.ai/install | bash   # or: npm i -g opencode-ai@latest
cd my-project && opencode                        # then type /init to create AGENTS.md
```

## Step 1 · Idea
- ★ **Paul Graham, "How to Get Startup Ideas" (2012).** Look for problems, preferably ones you have yourself. https://paulgraham.com/startupideas.html
- **This kit's idea bank:** 24 student-sized projects and a 5-minute picker. [`01-idea/IDEA-BANK.md`](01-idea/IDEA-BANK.md)

## Step 2 · Spec
- ★ **GitHub Spec Kit.** Open-source toolkit for spec-driven development with any coding agent: `/speckit.specify` → `/speckit.plan` → `/speckit.tasks` → `/speckit.implement`. https://github.com/github/spec-kit
- **Kiro specs.** How a spec-driven IDE structures requirements (in EARS notation), design and tasks. https://kiro.dev/docs/specs/
- **DeepLearning.AI and JetBrains, Spec-Driven Development with Coding Agents** (beginner, about 75 minutes, free to watch). https://www.deeplearning.ai/short-courses/spec-driven-development-with-coding-agents/

## Step 3 · Code
- ★ **Best practices for agentic coding.** Written for Claude Code, but the explore → plan → code → commit workflow and the verification advice apply to any agent. https://code.claude.com/docs/en/best-practices
- **OpenCode docs:** rules and AGENTS.md, skills, MCP. https://opencode.ai/docs
- **Google's engineering practices: Small CLs.** Why small changes get better reviews and fewer bugs. https://google.github.io/eng-practices/review/developer/small-cls.html
- **Conventional Commits 1.0.0.** A simple format for commit messages. https://www.conventionalcommits.org/en/v1.0.0/
- **GitHub Pages docs.** Host a static site for free. https://docs.github.com/en/pages

## Step 4 · Prompt
- ★ **Anthropic: Prompt engineering overview and best practices.** https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
- **OpenAI: Prompt engineering guide.** https://developers.openai.com/api/docs/guides/prompt-engineering
- **Google: Prompt design strategies (Gemini API).** https://ai.google.dev/gemini-api/docs/prompting-strategies
- **Prompt Engineering Guide** (DAIR.AI, free and open source). https://www.promptingguide.ai

## Rules, Skills and MCP
AGENTS.md, Agent Skills and MCP are all open standards hosted by the **Agentic AI Foundation** at the Linux Foundation, so they work across tools.
- ★ **AGENTS.md:** the open "README for agents" format, used by more than 60,000 open-source projects. https://agents.md
- ★ **Agent Skills specification:** supported by more than 70 agent platforms. https://agentskills.io/specification
- **Example skills from Anthropic** (including `skill-creator` and a template). https://github.com/anthropics/skills
- **skills CLI and directory:** `npx skills add <owner/repo>` installs skills into many agents. https://skills.sh
- **What MCP is.** Think "USB-C port for AI applications". https://modelcontextprotocol.io
- **Official MCP Registry:** a catalog of public servers. https://registry.modelcontextprotocol.io
- **Good first MCP servers for coding** (read-only access where possible):
  - GitHub MCP server (repos, issues, pull requests): https://github.com/github/github-mcp-server
  - Context7 (current library docs, so the agent stops using outdated APIs): https://github.com/upstash/context7
  - Playwright MCP (lets the agent test your app in a real browser): https://github.com/microsoft/playwright-mcp

## Free courses
The four-week plan in [`guides/LEARNING-PATH.md`](guides/LEARNING-PATH.md) puts these in order.
- ★ **MIT, The Missing Semester of Your CS Education** (2026 edition): shell, git, debugging, packaging. https://missing.csail.mit.edu/2026/
- ★ **GitHub Skills:** interactive courses that run in your own repo (Introduction to GitHub, GitHub Pages, Copilot, Actions). https://skills.github.com
- **Claude Academy:** free courses with certificates, including Claude Code in Action, Introduction to Agent Skills, Introduction to MCP and AI Fluency for Students. https://academy.claude.com
- **Hugging Face:** MCP Course and AI Agents Course. https://huggingface.co/learn/mcp-course · https://huggingface.co/learn/agents-course
- **Microsoft open-source curricula:** Generative AI for Beginners, MCP for Beginners, AI Agents for Beginners. https://github.com/microsoft/generative-ai-for-beginners · https://github.com/microsoft/mcp-for-beginners · https://github.com/microsoft/ai-agents-for-beginners

## Practice and community
- ★ **Major League Hacking (MLH) events:** free student hackathons, including the Canadian winter 2027 events listed in [`guides/LEARNING-PATH.md`](guides/LEARNING-PATH.md). https://mlh.com/events
- **AKCSE YG:** the Young Generation network of the Association of Korean-Canadian Scientists and Engineers, which hosted this talk. Look for the AKCSE chapter on your campus for study nights, mentorship and events.

## Safety and security
- ★ **OWASP Top 10 for LLM Applications 2025:** prompt injection, sensitive information disclosure, supply chain and more. https://genai.owasp.org/llm-top-10/
- **GitHub push protection for users:** blocks known secret types from being pushed to public repos. https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/push-protection-for-users
- This kit's [`guides/SAFETY.md`](guides/SAFETY.md).

## Research and industry reports
- **DORA (Google Cloud), 2025 State of AI-assisted Software Development** and the **DORA AI Capabilities Model.** "AI is an amplifier"; seven capabilities, including strong version control and working in small batches. https://dora.dev/ai/capabilities-model/
- **Stack Overflow 2026 Developer Survey: AI.** https://survey.stackoverflow.co/2026/ai
- **METR (2025): Measuring the impact of early-2025 AI on experienced open-source developer productivity.** https://arxiv.org/abs/2507.09089
- **KPMG in Canada (2026): student survey on generative AI.** https://kpmg.com/ca/en/media/2026/09/majority-of-students-use-ai-but-educators-sound-alarm.html
- **Linux Foundation (2025): formation of the Agentic AI Foundation**, and **Anthropic (2026): donating Agent Skills to the Agentic AI Foundation.** https://www.linuxfoundation.org · https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation

## How the talk's slides were designed
- **academic-pptx-skill:** a Skill for communication-first presentations (action titles, one idea per slide, citations, a conclusions slide left up during Q&A). https://github.com/gabberflast/academic-pptx-skill
