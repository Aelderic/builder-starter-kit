# Best practices for building with AI

| When | What to do | Example or original guidance |
|---|---|---|
| Choosing an idea | Pick one user, one input, and a result you can demonstrate. Ask how the person handles the problem today. | [Idea brief](../01-idea/IDEA.md) · [How to Get Startup Ideas — Paul Graham](https://paulgraham.com/startupideas.html) |
| Writing the spec | Make each Must observable. Write a normal case and a bad input before asking the agent to implement them. | [Worked FinalsPlanner spec](../examples/finals-planner/SPEC.md) · [Given/When/Then — Cucumber](https://cucumber.io/docs/gherkin/reference/) |
| Changing code | Give the agent a short task and the relevant files. Run the check, inspect new and changed files, and commit the verified work with its rationale. | [Kit coding workflow](../03-code/WORKFLOW.md) · [Small changes — Google Engineering Practices](https://google.github.io/eng-practices/review/developer/small-cls.html) |
| Choosing an architecture | Try ordinary code or one model call. Add a tool or workflow when it solves a specific failure you can show. | [Framework guide](FRAMEWORKS.md) · [Building effective agents — Anthropic](https://www.anthropic.com/research/building-effective-agents) |
| Changing a prompt or model | Compare versions on the same cases. Check exact facts in code and review subjective decisions against a rubric. Save the version and what failed. | [Offline eval lab](../examples/meeting-notes-eval/README.md) · [Evaluation best practices — OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices) |
| Giving an agent tools | Bound its permissions and retries. Treat retrieved text as data, validate arguments, and check the intended destination before a write. | [Kit safety guide](SAFETY.md) · [MCP security guidance — Model Context Protocol](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) |
| Sharing a UI | Try the main task with a keyboard, on a narrow screen, and with an empty input. Ask another person to follow the README unaided. | [Shipping guide](SHIP-IT.md) · [Accessibility Easy Checks — W3C WAI](https://www.w3.org/WAI/test-evaluate/easy-checks/) |

The [research notes](RESEARCH-NOTES.md) describe what the studies measured, how far their findings apply, and a small experiment you can run yourself.
