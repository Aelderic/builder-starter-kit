# Resources for AI builders

Start with [the walkthrough](START-HERE.md). Use this page when you need a tool, a course, or the original source for a practice. Account requirements, limits, model access, and API billing change. Check the provider's linked page before choosing.

## Choose a tool

| If you want to… | Try | Access |
|---|---|---|
| Explore an idea, draft a spec, or ask for an explanation | [ChatGPT by OpenAI](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq), [Claude by Anthropic](https://claude.com/pricing), or [QwenWork by Alibaba](https://qwenwork.ai/pricing) | Free plans with usage limits. The kit's copy-paste prompts work in chat. |
| Edit a repo and run tests | [OpenAI Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans), or [OpenCode](https://opencode.ai/docs/models/#free-models) | Free entry points with limits. Check which surfaces and models your plan includes. |
| Use a terminal agent you already know | [Anthropic Claude Code](https://claude.com/pricing), [Google Antigravity](https://antigravity.google/docs/getting-started), or [Alibaba Qwen Code](https://github.com/QwenLM/qwen-code) | Check plan or model-provider access. An open-source client can still use a paid model. |
| Plan a larger project from a spec | [GitHub Spec Kit](https://github.com/github/spec-kit) or [AWS Kiro](https://kiro.dev/docs/specs/) | Spec Kit is open source. Check [Kiro plans](https://kiro.dev/pricing/) for limits. |
| Run a model locally | [Ollama](https://docs.ollama.com/) | Check the model's hardware requirements and license. |
| Add a model to your app | [OpenAI API](https://openai.com/api/pricing/), [Claude API](https://claude.com/pricing#api), or [Gemini API](https://ai.google.dev/gemini-api/docs/pricing) | Check API billing separately from chat access. The [offline eval lab](examples/meeting-notes-eval/) needs no key. |

Verified students can also look at the [GitHub Student Developer Pack](https://education.github.com/pack) and the [current Copilot Student eligibility page](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students).

## UI, slides, and reusable toolsets

| Tool or skill | When to use it | Maintainer |
|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) | Give a coding agent design guidance and review a UI for hierarchy, consistency, and accessibility. | Paul Bakaus and contributors |
| [academic-pptx-skill](https://github.com/gabberflast/academic-pptx-skill) | Plan a research talk with clear slide claims, readable exhibits, and citations. This skill informed the webinar deck. | Gabberflast |
| [Claude skills catalog](https://github.com/anthropics/skills) | Find Anthropic's PowerPoint, spreadsheet, Word, and PDF skills and see how skills are structured. Check each skill's terms. | Anthropic |
| [OpenAI plugins](https://github.com/openai/plugins) | Browse integrations and skills for supported document and presentation workflows. | OpenAI and plugin maintainers |
| [Quarto presentations](https://quarto.org/docs/presentations/) | Write slides in Markdown and render PowerPoint, HTML, or PDF. | Posit and Quarto contributors |
| [Canva Presentations](https://www.canva.com/presentations/) | Work on a deck with a visual editor and templates. Some assets and features depend on the plan. | Canva |

These are links to upstream projects. Their licenses and terms apply. The MIT license in this repo covers the kit's own material. Review a skill's instructions, scripts, and permissions before installing it.

## Learn one thing, then build something

- **Idea and scope** — Pick a weekly problem from the [idea bank](01-idea/IDEA-BANK.md). Read Paul Graham's [How to Get Startup Ideas](https://paulgraham.com/startupideas.html) for a way to look for problems you know firsthand.
- **Spec and code** — Use the [spec template](02-spec/SPEC.md), then try [Spec-Driven Development with Coding Agents](https://www.deeplearning.ai/short-courses/spec-driven-development-with-coding-agents/) from DeepLearning.AI and JetBrains. [MIT's Missing Semester](https://missing.csail.mit.edu/2026/) covers the shell, Git, debugging, and agentic coding.
- **Review and ship** — Google's [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) explains why small changes are easier to review. Practice in [GitHub Skills](https://skills.github.com) and follow the [kit's shipping guide](guides/SHIP-IT.md).
- **Prompts and context** — Try the [kit's prompts](04-prompt/PROMPTS.md) alongside [Anthropic's context engineering guide](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), [OpenAI's prompting guide](https://developers.openai.com/api/docs/guides/prompt-engineering), or [Google's prompt design guide](https://ai.google.dev/gemini-api/docs/prompting-strategies).
- **Agents and evals** — Take the [Hugging Face Agents Course](https://huggingface.co/learn/agents-course), explore [Microsoft's AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners), or try the [offline eval lab](examples/meeting-notes-eval/).
- **Practice with others** — Find events on the [Major League Hacking calendar](https://mlh.com/events) or through your campus AKCSE chapter. See the [four-week learning path](guides/LEARNING-PATH.md).

## Standards and safety

- [AGENTS.md](https://agents.md) for project instructions, the [Agent Skills specification](https://agentskills.io/specification) for reusable workflows, and the [skills CLI](https://github.com/vercel-labs/skills) for discovery and installation.
- [Model Context Protocol](https://modelcontextprotocol.io/) for connecting to tools and data, the [official registry](https://registry.modelcontextprotocol.io/) for discovering servers, and the [Hugging Face MCP course](https://huggingface.co/learn/mcp-course) for practice.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) and [MCP security guidance](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) for permissions, data boundaries, and reviewing model outputs.
- [Claude Academy](https://academy.claude.com/) for courses on Claude, skills, and AI fluency.

## Sources from the webinar

The [research notes](guides/RESEARCH-NOTES.md) explain the engineering evidence and how to apply it. The talk's survey context comes from [KPMG in Canada's student survey](https://kpmg.com/ca/en/media/2026/09/majority-of-students-use-ai-but-educators-sound-alarm.html) and the [Stack Overflow 2026 Developer Survey](https://survey.stackoverflow.co/2026/ai). See the [Linux Foundation's Agentic AI Foundation announcement](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) and [Anthropic's Agent Skills announcement](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) for the standards' history.
