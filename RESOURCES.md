# Resources for AI builders

Find a product by the job you want to do. The links go to the providers’ own docs and plan pages. Access notes checked December 3, 2026. For libraries you can build into an app, open the [framework guide](guides/FRAMEWORKS.md).

## Choose a tool

| Job | Tools and access |
|---|---|
| Set up a place to code | Use [Visual Studio Code from Microsoft](https://code.visualstudio.com/docs/getstarted/overview) on your computer or open a browser workspace with [GitHub Codespaces](https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces). Personal GitHub accounts include a monthly Codespaces allowance. |
| Plan in chat | Paste the [kit prompts](04-prompt/PROMPTS.md) into a free chat plan. [OpenAI ChatGPT](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq) · [Anthropic Claude](https://claude.com/pricing) · [Google Gemini](https://support.google.com/gemini/answer/16275805?hl=en) · [Alibaba QwenWork](https://qwenwork.ai/pricing) |
| Edit files and run tests | Codex includes local access on ChatGPT Free. Copilot Free has an allowance. OpenCode offers free models as well as paid providers. [OpenAI Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) · [GitHub Copilot IDE quickstart](https://docs.github.com/en/copilot/get-started/quickstart-for-using-github-copilot-in-your-ide) and [plans](https://docs.github.com/en/copilot/get-started/plans) · [OpenCode model options](https://opencode.ai/docs/console/models/#free-models) |
| Use another coding agent | Check account and model requirements. Claude Code requires an eligible subscription or provider billing. [Anthropic Claude Code](https://code.claude.com/docs/en/overview) · [Google Antigravity](https://antigravity.google/docs/getting-started) · [Alibaba Qwen Code](https://github.com/QwenLM/qwen-code) |
| Build from a spec | Write the first spec with the [kit template](02-spec/SPEC.md). For a larger project, try [GitHub Spec Kit](https://github.com/github/spec-kit) or [Kiro specs](https://kiro.dev/docs/specs/) from AWS. [Kiro plans](https://kiro.dev/pricing/) |
| Prototype a web interface | Describe a screen, preview it, and inspect the generated code with [v0 by Vercel](https://v0.app/docs/quickstart). See [current plan limits](https://v0.app/pricing). |
| Publish a demo | Use [GitHub Pages](guides/SHIP-IT.md) for a static site or [Hugging Face Spaces](https://huggingface.co/docs/hub/spaces-overview) for an interactive model demo. Spaces offers CPU hosting and paid hardware upgrades. |
| Run a model on your computer | Choose a model your hardware can run and read its license. [Ollama documentation](https://docs.ollama.com/) |
| Call a model from your app | API billing is separate from a chat plan. Try the [offline eval](examples/meeting-notes-eval/README.md) first. [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) · [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) · [Gemini API pricing](https://aistudio.google.com/docs/pricing) |

For student benefits, check the [GitHub Student Developer Pack](https://education.github.com/pack) and [Copilot Student eligibility](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students).

## UI, slides, and reusable toolsets

- **UI design and review.** Find Impeccable and frontend skills with their original credits in the [skill directory](skills/README.md). For a manual review, check keyboard focus, contrast, and form labels with [W3C WAI’s Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/).
- **Slide production.** The [skill directory](skills/README.md) covers academic talks, PowerPoint files, and Google Slides. For a Markdown workflow, use [Quarto by Posit and contributors](https://quarto.org/docs/presentations/). For a visual editor, use [Canva Presentations](https://www.canva.com/presentations/).

## Learn while building

| When you get stuck | Read or try |
|---|---|
| “I need an idea I can finish.” | Start with the [24 student project ideas](01-idea/IDEA-BANK.md). Paul Graham describes how to spot problems you already know in [How to Get Startup Ideas](https://paulgraham.com/startupideas.html). |
| “This is my first web page or commit.” | Build [Your first website with MDN contributors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website), try [GitHub’s first repository exercise](https://github.com/skills/introduction-to-github), or look up Git concepts in [Pro Git by Scott Chacon and Ben Straub](https://git-scm.com/book/en/v2). |
| “I need clearer instructions for my agent.” | Start with [builder prompts and original prompt libraries](04-prompt/PROMPTS.md), or adapt a [template for an AI feature](04-prompt/AI-FEATURES.md). [OpenAI prompting](https://developers.openai.com/api/docs/guides/prompt-engineering) · [Google prompt design](https://aistudio.google.com/docs/prompting-strategies) · [Anthropic context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) |
| “I want to build an agent.” | Try one lesson from the [Hugging Face Agents Course](https://huggingface.co/learn/agents-course) or [Microsoft’s AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners). Apply it with the [kit’s agent and model guide](guides/AGENTS-AND-EVALS.md). |

For courses on the shell, specs, and shipping, or to find a Canadian hackathon, use the [four-week learning path](guides/LEARNING-PATH.md).

## Standards and safety

- **Project instructions and skills.** [AGENTS.md](https://agents.md) · [Agent Skills specification](https://agentskills.io/specification) · [Vercel’s skills CLI](https://github.com/vercel-labs/skills)
- **Tool connections.** [Model Context Protocol](https://modelcontextprotocol.io/) · [Official MCP Registry](https://registry.modelcontextprotocol.io/) · [MCP security guidance](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices)
- **Review.** [Google Engineering Practices on small changes](https://google.github.io/eng-practices/review/developer/small-cls.html) · [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)

## Sources from the webinar

The [research notes](guides/RESEARCH-NOTES.md) cover studies of productivity and learning. For the talk’s survey figures and terminology, see [KPMG in Canada’s student survey](https://kpmg.com/ca/en/media/2026/09/majority-of-students-use-ai-but-educators-sound-alarm.html), the [Stack Overflow 2026 Developer Survey](https://survey.stackoverflow.co/2026/ai), and [Collins’ 2025 Word of the Year](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/). For the standards’ history, see the [Linux Foundation’s AAIF announcement](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) and [Anthropic’s Agent Skills announcement](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation).
