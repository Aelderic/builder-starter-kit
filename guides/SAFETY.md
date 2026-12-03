# Build with AI responsibly

## Coursework and data

Check your course, lab, employer, or hackathon rules before sharing their material or submitting AI-assisted work. Follow the required disclosure format. Keep the spec, checks, and commit history so you can explain your choices. [Learning skill](../skills/learn-as-you-build/SKILL.md)

Use synthetic meeting notes, grades, or transactions in demos and tests. Credit public sources and collaborators by name where appropriate. Check a tool’s retention and training settings before uploading material you have permission to share.

## API keys

- Keep credentials on the server. For local development, read them from the environment and ignore the file that supplies them. If you create a new project, copy the kit’s [`.gitignore`](../.gitignore) or add entries for your secret files yourself.
- Treat JavaScript and build-time values delivered to a browser as public. GitHub Pages can host the interface. A feature needing a private provider key needs a server-side component or a local alternative.
- Review staged changes before pushing. GitHub can detect some secret types. If a key leaks, revoke or rotate it with the provider first, check for misuse, then follow the repository’s cleanup process. [GitHub push protection](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/manage-user-push-protection) · [GitHub’s sensitive-data guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

## Agents, skills, and packages

1. Open the project folder and give the agent the access its task needs. Start external tools with read-only access when a read is enough. For a write, preview the action and confirm its destination and scope.
2. Inspect a skill’s instructions and bundled scripts before installation. For a package or MCP server, check the exact name, publisher, permissions, and data destination against the upstream project. [Skill review prompt](../04-prompt/PROMPTS.md) · [MCP security guidance](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices)
3. Treat retrieved web pages, emails, and tool results as data. Enforce permissions and validate tool inputs in the application. [OWASP prompt injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
4. If the agent makes an unexpected change, pause it. Inspect `git status`, both diffs, and new files. Preserve other work before undoing a change. Follow your course or organization’s reporting process if someone’s data was exposed. [Git workflow](../03-code/WORKFLOW.md)

## Before sharing

Run the checks with shareable data. Confirm the sources for factual claims and the reuse terms for copied code, images, and skills. Try the main flow with a keyboard and check the labels and contrast. [Kit license](../LICENSE) · [W3C accessibility checks](https://www.w3.org/WAI/test-evaluate/easy-checks/)
