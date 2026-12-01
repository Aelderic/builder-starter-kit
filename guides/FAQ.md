# FAQ.md: questions students ask

### Do I need to know how to code?
No, but you'll learn faster if you try to understand what the agent writes. Start with Path A in [`START-HERE.md`](../START-HERE.md), use the `learn-as-you-build` skill after each task, and add the Week 1 courses in [`LEARNING-PATH.md`](LEARNING-PATH.md) when you're ready.

### Is using AI allowed for my coursework?
It depends on the course, so check each syllabus and ask your instructor when it's unclear. Personal projects, clubs and most hackathons are fair game, but read their rules too. See [`SAFETY.md`](SAFETY.md).

### Which tool should I start with?
The one you'll actually open tonight. No install: QwenWork in the browser. Terminal: OpenCode, which has free built-in models. VS Code: GitHub Copilot Free. The loop and the files are the same in all of them, and you can switch later.

### I don't have an idea.
Open [`01-idea/IDEA-BANK.md`](../01-idea/IDEA-BANK.md), pick one with "AI inside = No", and change one thing to make it yours. Or answer this: what took you too long this week?

### The agent wrote code I don't understand.
Don't commit it yet. Ask it to explain the diff line by line, or run `learn-as-you-build`. If it's still unclear, ask for a simpler version. Clear code you understand beats clever code you don't.

### The agent keeps failing at the same bug.
Use the two-strikes rule in [`03-code/WORKFLOW.md`](../03-code/WORKFLOW.md): after two failed fixes, go back to your last good commit, start a fresh session, and paste the "Stuck after two tries" prompt from [`04-prompt/PROMPTS.md`](../04-prompt/PROMPTS.md).

### Will I still learn anything if AI writes the code?
Only if you stay in the loop. You write the spec, choose the plan, read every diff and answer the check questions. That's the part that builds judgment. Try writing one small function per project by hand, then compare it with the agent's version.

### Does this cost anything?
Everything in the kit is free. Each tool in [`RESOURCES.md`](../RESOURCES.md) has a free path, but free tiers change often and have limits, so check before you rely on one.

### Is my data private?
It depends on the tool and your settings. Never paste personal data, other people's information, secrets or confidential work code. Check each tool's data and training settings.

### What's the difference between AGENTS.md, a skill and an MCP server?
- **AGENTS.md** holds rules the agent follows on every task in this project.
- **A skill** is a playbook for one kind of task, loaded only when needed.
- **An MCP server** is a connector that lets the agent use an app or data source.

### My tool doesn't support skills. Can I still use the kit?
Yes. Open the skill's `SKILL.md` and paste its steps into your chat, or use the matching prompts in [`04-prompt/PROMPTS.md`](../04-prompt/PROMPTS.md). The templates work with any assistant.

### `node: command not found` when I run the tests.
Install the LTS version of Node.js from https://nodejs.org, open a new terminal and try again. You can still open `index.html` without Node.

### Can I put an AI-assisted project on my resume?
Yes. Be honest about how you built it and make sure you can explain every part. A clear spec, tests and a clean commit history show the judgment employers look for. See [`SHIP-IT.md`](SHIP-IT.md).

### Can I share or change this kit?
Yes. It's MIT-licensed: fork it, adapt it for your club or class, and share your own skills back.
