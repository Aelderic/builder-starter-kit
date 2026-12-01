# SAFETY.md: build with AI responsibly

Five areas to get right from day one: academic integrity, privacy, secrets, agent permissions, and what you install. None of them take long, and all of them are easier to get right at the start than to fix later.

---

## 1. Academic integrity

- **Policies differ by course,** even within the same department. Read the syllabus before using AI on anything graded. If it's unclear, ask your instructor, ideally in writing.
- **Disclose when asked.** A short note is usually enough: which tool, what you used it for, and what you changed yourself.
- **Never submit what you can't explain.** If you couldn't walk a TA through it line by line, you're not done. The `learn-as-you-build` skill helps here.
- **Keep your process.** Your `IDEA.md`, `SPEC.md`, `TASKS.md` and commit history show how you thought about the problem, which is useful if anyone ever asks.
- Personal projects, hackathons and clubs usually have their own rules. Check them too (hackathons often require that the work be done during the event).

## 2. Privacy

- **Don't paste other people's personal information** into AI tools: names, student numbers, grades, health details, messages or photos.
- **Don't paste confidential material.** Co-op and internship code belongs to your employer, and unpublished research data belongs to your lab. Follow their rules on AI tools.
- **Use made-up sample data** in your projects and tests. Never use real classmates or club members.
- **Check your tool's data settings,** including whether your conversations can be used for training and how to turn that off.

## 3. Secrets (API keys, tokens, passwords)

- **Never paste a secret into a prompt, and never commit one.** Keep keys in a `.env` file, read them from environment variables, and keep `.env` in `.gitignore`. This kit's `.gitignore` already does that.
- **Anything in a front-end app is public.** If your site runs in the browser, anyone can read its code. Don't put keys there, even "temporarily".
- **GitHub helps, but don't rely on it.** Push protection for users is on by default and blocks pushes that contain known secret types to public repositories. It can't catch everything.
- **If a key leaks:** revoke or rotate it first (in the provider's dashboard), *then* clean up the code. Deleting the commit isn't enough. The key is still in the history and may already have been copied.

## 4. Agent permissions

- **Read commands before you approve them,** especially anything that deletes files, installs software, touches git history or sends data over the network.
- **Keep the agent inside the project folder.** Don't run it from your home folder or a folder full of personal files.
- **Be careful with auto-approve modes.** Use them only in a throwaway folder or a container, never next to anything you can't lose.
- **Commit before big changes,** so you can always roll back with git.

## 5. What you install: skills, MCP servers and packages

- **Read a skill before you install it,** including the ones in this kit. A `SKILL.md` is instructions your agent will follow. Use the "Review a skill before installing it" prompt in [`04-prompt/PROMPTS.md`](../04-prompt/PROMPTS.md).
- **Prefer MCP servers maintained by the vendor** (for example GitHub's own server for GitHub), give them the least access they need (read-only tokens where possible), and turn them off when you're done.
- **Watch for prompt injection,** the number one risk in OWASP's Top 10 for LLM Applications (2025). Text in a web page, file, email or issue can contain instructions aimed at your agent. Be extra careful when an agent can both read untrusted content *and* act (send messages, push code, spend money).
- **Check packages before installing them.** AI tools sometimes suggest packages that don't exist, and attackers register those names. Confirm the package is real, widely used and maintained, and spelled exactly right.

## Also worth knowing

- **AI makes things up.** Check facts, dates, citations and API details against the official docs (OWASP lists this as misinformation).
- **Licences matter.** Code you copy keeps its licence. This kit is MIT-licensed, so you can reuse it with the licence notice.
- **Accessibility is part of quality.** Check colour contrast, keyboard use and phone layout before you call something done.

## If something goes wrong

1. Stop the agent.
2. If a secret leaked, revoke or rotate it now.
3. Use `git status` and `git diff` to see what changed, and `git restore` or `git revert` to undo it.
4. If it involves coursework or someone else's data, tell your instructor or the person affected. Owning it early is always better.

---

### Sources
- OWASP. (2025). *Top 10 for LLM Applications 2025* (LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Supply Chain, LLM06 Excessive Agency, LLM09 Misinformation). https://genai.owasp.org/llm-top-10/
- GitHub Docs. *Push protection for users.* https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/push-protection-for-users
- Model Context Protocol. *Security best practices.* https://modelcontextprotocol.io
- Anthropic. *Best practices for Claude Code* (permissions and safe autonomy). https://code.claude.com/docs/en/best-practices
