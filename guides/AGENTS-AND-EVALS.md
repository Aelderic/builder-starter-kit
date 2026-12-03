# Using a coding agent and building an AI feature

## Give a coding agent its first task

1. Open the project folder in your agent. Put the [rules template](../03-code/AGENTS.md) at the project root and fill in the exact run and test commands. Check your tool's docs for its project instruction file.
2. Give it a [spec](../02-spec/SPEC.md), a single task, and the check that shows the task works. In a chat-only tool, paste the relevant spec and code and run the checks yourself.
3. Review the diff and the actual output. Make one small commit when the result passes. Use the [debugging skill](../skills/debug-systematically/SKILL.md) when you can reproduce a failure.

> Read SPEC.md and AGENTS.md. Propose the smallest task that satisfies AC1 and name the check you would run. Wait for my go-ahead before editing. After implementation, show the test output and summarize the diff.

| Put this in… | When you need… |
|---|---|
| `AGENTS.md` | Project rules, commands, and constraints every task should follow |
| A skill folder containing `SKILL.md` | A reusable procedure for a specific job, such as debugging or evaluating outputs |
| An MCP connection | A supported way for an agent to read from or act in another tool |

## Decide whether your app needs a model

| Start with | Example |
|---|---|
| Ordinary code when the rules are clear | Calculate study hours or validate a date |
| One model call when language varies | Extract action items from a meeting note into a defined JSON shape |
| A workflow when you can write down the sequence | Extract, validate, then show a review screen |
| An agent when the next step depends on what it finds | Inspect a sandbox repo, choose relevant read-only checks, and summarize evidence |

Start with representative inputs and expected results. For model calls, validate the response before using it and give users a way to edit it or retry. Use fake data during development. Keep API keys on the server, cap requests and retries, and set a usage budget before sharing an API-backed app.

The [framework guide](FRAMEWORKS.md) links the original quickstarts for adding a tool, retrieving documents, and tracing a run.

## Write the eval before you change the prompt

An **eval** runs a saved set of inputs against a defined rubric. Keep a baseline, run the same cases after a prompt or model change, and read the failures.

1. Save typical, empty, ambiguous, and previously failed cases. Use synthetic or approved data.
2. Check shape and required facts in code. Review language quality and ambiguous judgments against a written rubric.
3. Record the model, prompt version, case set, and results. Re-run important cases on live models to see variability. Track latency and cost if they matter to users.

Try the [offline meeting-notes eval](../examples/meeting-notes-eval/README.md) and copy the [eval plan template](../skills/evaluate-ai-feature/assets/EVAL.template.md) into your own project.

## Connect tools in a test workspace

Start with one read-only capability and data you can share. Check what the server can access, where its data goes, and which scopes it requests. Treat text returned by tools as data. Enforce authorization and validate arguments in the application. For writes, show the proposed action, confirm the destination and scope, and use a preview where available. Bound how many actions the agent can take and define how it stops if a tool fails.

[Research and engineering sources](RESEARCH-NOTES.md) · [Safety guide](SAFETY.md)
