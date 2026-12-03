# Research notes for AI builders

Use these sources to choose what to measure and what to verify on your own project.

## What the studies measured

| Source | What it found | Try this |
|---|---|---|
| [DORA, State of AI-assisted Software Development (2025)](https://dora.dev/research/2025/dora-report/) and [AI Capabilities Model](https://dora.dev/ai/capabilities-model/report/) | The report associates AI's effects with the practices teams already have. Small batches and strong version control are among the capabilities DORA highlights. The research covers organizations, so use it as guidance for your own workflow. | Give the agent one task, run its check, and commit the reviewable diff. |
| [Becker et al., METR randomized trial (2025)](https://arxiv.org/abs/2507.09089) | Sixteen experienced open-source developers took 19% longer with early-2025 tools across 246 real tasks in familiar repositories. [METR's 2026 update](https://metr.org/blog/2026-02-24-uplift-update/) describes selection effects that complicate newer estimates. | Time a real task from spec to passing checks. Include prompting, review, and rework. |
| [Cui et al., three workplace field experiments](https://www.microsoft.com/en-us/research/publication/the-effects-of-generative-ai-on-high-skilled-work-evidence-from-three-field-experiments-with-software-developers/) · [Journal publication (2026)](https://doi.org/10.1287/mnsc.2025.00535) | The pooled estimate across 4,867 developers was about 26% more completed tasks among coding-assistant users, with substantial uncertainty. This counts tasks completed in workplaces, while METR measured task duration in familiar open-source repos. | Compare a few similar tasks within your own project and track time and quality separately. |
| [Shen and Tamkin, AI assistance and coding skill formation (2026)](https://www.anthropic.com/research/AI-assistance-coding-skills) | In a randomized study using an unfamiliar Python library, the AI-assisted group scored lower on a later comprehension quiz. The task and sample limit how far that result generalizes. | Explain the diff, then reproduce a small part by hand. Try the [learn-as-you-build skill](../skills/learn-as-you-build/SKILL.md). |

For a small personal experiment, write down the task, tool, check, elapsed time, and rework time. Repeat across similar tasks. A few observations can guide your own habits while leaving uncertainty about cause and effect.

## What developers do with prompts

| Source | What the researchers observed | A check you can use |
|---|---|---|
| [Basmov, Goldberg, and Tsarfaty, Prompts in the Wild (2026 preprint)](https://arxiv.org/html/2608.12905v1) | The authors collected 57,500 unique application prompts from GitHub. Question answering, text generation, extraction, summarization, and classification were the five most frequent task labels in their dataset (Table 9). | Pick a [feature template](../04-prompt/AI-FEATURES.md), try it on three examples from your use case, and inspect the errors. |
| [Tafreshipour et al., Prompting in the Wild (MSR 2025)](https://arxiv.org/abs/2412.17298) | Across 1,262 prompt changes in 243 GitHub repositories, 21.9% of changes were documented in commit messages. | Commit the prompt alongside a regression case. Explain which failure motivated the edit and how the output changed. |
| [Liu et al., Lost in the Middle (TACL 2024)](https://aclanthology.org/2024.tacl-1.9/) | On the document QA and retrieval tasks studied, moving relevant information within a long input often changed the result. | Move the same supporting excerpt to the beginning, middle, and end. Check whether your model gives a supported answer each time. |

These studies describe particular repositories, tasks, and models. For reported use of specific frameworks, see the [developer-survey figures](FRAMEWORKS.md#what-developers-reported-using).

## Engineering guidance

- **Start with the simplest architecture that can pass your cases.** Try code or one model call before a workflow with multiple calls. Give an agent tools and decision-making only where that flexibility helps. [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- **Give the model focused context and an observable finish line.** Supply the current spec, relevant files, and a test command or screenshot target. [Anthropic, Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Test outputs and outcomes.** Grade objective requirements in code, review subjective ones with a person, and check actual state changes for tool workflows. Repeat trials when the model introduces variability. [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- **Keep permissions in the application.** Treat external content as input data. Validate tool arguments in code and restrict each tool to the access it needs. [OWASP, Prompt injection mitigations](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) · [MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices)

Apply these practices with the [coding loop](../03-code/WORKFLOW.md) and the [agent and model guide](AGENTS-AND-EVALS.md).
