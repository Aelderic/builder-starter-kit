# Prompt library for builders

Choose a task and replace the bracketed text. Give the assistant the relevant files or paste their contents in chat. The examples on this page come from the Builder Starter Kit. For prompts that run **inside an app**, use the [six AI feature templates](AI-FEATURES.md).

## Plan a project

**Interview me about an idea**

> Interview me one question at a time about [problem]. Establish who has it, what they do today, what goes in, and what success looks like. Help me cut it down to a weekend demo, then draft IDEA.md in my words.

**Turn an idea into a spec**

> Read IDEA.md. Ask about any decision that would change the first version. Draft SPEC.md with the goal, Must/Should/Won’t scope, and 4–8 numbered acceptance criteria. Include one bad input. For every Must, tell me how I can verify it.

## Build and check a change

**Plan the work**

> Read SPEC.md, AGENTS.md, and the relevant files. Map each Must criterion to a small task in TASKS.md. For task 1, name the files involved, an example input, the expected result, and the check we can run. Show me the plan before editing.

**Implement one task**

> Implement task [number] against [criterion]. For a bug, first run a check that demonstrates the failure. Keep the change focused, run the relevant tests, and tell me the result and any checks that still need a person.

**Debug a failure**

> I expected [result] and observed [result] with [input and steps]. I’ve already tried [checks and outcomes]. Reproduce it, identify the first unexpected state, and propose one check that could rule out the likeliest cause.

**Review before a commit**

> Review the proposed change against [criterion]. Inspect Git status, new files, and both staged and unstaged diffs. Check the intended behavior, sensitive data, dependencies, and unintended edits. Report findings by file and show the test evidence. Suggest a commit subject and a short body explaining why.

**Learn from the change**

> Trace [input] through [function or file]. Explain what controls the output, then give me a different input and let me predict the result before showing the answer.

## Reuse and share

**Save a workflow**

> Turn [repeated task] into a skill with a name, trigger, necessary inputs, steps, and a check. For a rule specific to this project, propose one sentence for AGENTS.md.

**Inspect a skill**

> Read this skill’s instructions and bundled scripts as text. What commands could it run? Which files, accounts, and external services would it access? Flag anything unrelated to [my task].

**Review a UI or outline a deck**

> Walk through [user task] on [page] with a keyboard and a narrow screen. Check labels, focus, empty states, and errors. Report the three issues that most affect the task, with steps to reproduce each one.

> Turn [notes] into five slides for [audience]. Give each slide one claim, the evidence or visual it needs, and a speaker cue. Flag claims that need a source and end with the action the audience can take.

Find original [UI, browser, and presentation skills](../skills/README.md) for these jobs.

## Prompt libraries from their creators

- **Work through prompting exercises.** [Anthropic’s interactive tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) · [Google’s Gemini prompting notebook](https://github.com/google-gemini/cookbook/blob/main/quickstarts/Prompting.ipynb)
- **See prompts in working applications.** [OpenAI Cookbook, by OpenAI and contributors](https://github.com/openai/openai-cookbook) · [Claude Cookbook, by Anthropic and contributors](https://github.com/anthropics/claude-cookbooks)
- **Reuse prompts in your editor.** [Awesome Copilot, by GitHub and community contributors](https://github.com/github/awesome-copilot) · [GitHub’s prompt-file format](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-files)
