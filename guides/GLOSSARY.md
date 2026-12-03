# Builder glossary

## Building and checking

| Term | Meaning in this kit |
|---|---|
| **Acceptance criterion (AC)** | An observable result that defines done. AC1 in FinalsPlanner says no day may exceed the chosen study cap. |
| **Spec** | The written agreement on scope, constraints, and acceptance criteria. Spec-driven development uses it to guide planning, implementation, and review. |
| **User story** | A need in the user’s words. “As a student, I want to set a daily cap so I can fit studying around my classes.” |
| **Given / When / Then** | A way to describe a starting condition, an action, and an expected result. [Cucumber’s reference](https://cucumber.io/docs/gherkin/reference/) |
| **MoSCoW** | Four priority levels: Must, Should, Could, and Won’t this time. The kit uses Must, Should, and Won’t for a weekend project. [Agile Business Consortium](https://www.agilebusiness.org/resource/what-is-moscow-prioritization/) |
| **EARS** | Easy Approach to Requirements Syntax. One form reads “When [event], the system shall [response].” |
| **Test** | A repeatable check of behavior. A manual check can cover interactions with another app, such as importing a calendar file. |
| **Eval** | A set of cases and a scoring rule for an AI feature. A **baseline** gives a result to compare later changes against. A **fixture** is saved example data used by a check. |

## Git and project files

| Term | Meaning in this kit |
|---|---|
| **Repository (repo) / project root** | A repo is a project tracked by Git. Its root is the top-level folder. A downloaded ZIP contains a snapshot of the files. |
| **Diff / staging** | A diff shows changes. Staging selects content for the next commit. `git status` lists new files, `git diff` shows tracked unstaged edits, and `git diff --staged` shows the selected changes. |
| **Commit / branch** | A commit is a saved snapshot with a message. A branch is a named line of work. **Conventional Commits** adds a type to the subject, such as `fix: reject past exam dates`. |
| **Pull request (PR)** | A proposal to review and merge changes from one branch into another. |
| **Continuous integration (CI)** | Frequently integrating changes and checking them automatically. This kit uses GitHub Actions for its checks on pushes and pull requests. |
| **Node.js** | A program that runs JavaScript outside a browser. It runs the tests and the offline eval lab in this kit. |

## AI and tools

| Term | Meaning in this kit |
|---|---|
| **LLM / token / context window** | A large language model processes input and generates output in pieces called tokens. Its context window limits how much input and output fit in one request. |
| **Prompt** | The instructions and context you give a model for a task. Include the result you want and a way to judge it. |
| **Coding agent** | An AI tool that can use granted capabilities, such as reading files, editing code, or running a test, to complete a task. |
| **AGENTS.md** | A file of project-specific instructions for compatible coding agents. This kit uses it for commands, conventions, and limits. |
| **Agent Skill** | A folder with a `SKILL.md` containing a name, a description, and steps for a reusable job. Some include scripts or assets. |
| **Model Context Protocol (MCP)** | A protocol for connecting an AI application to tools and data. An **MCP server** exposes capabilities, such as reading a calendar. |
| **Secret / API key** | A credential that grants access to a service. Keep it out of code, browser bundles, prompts, and Git. A local `.env` file is one way to supply it to a server. |
| **Hallucination / prompt injection** | A hallucination is an unsupported or incorrect model output. Prompt injection occurs when untrusted content tries to steer the model’s instructions. |
| **Vibe coding** | The talk uses this term for building through natural-language requests with little inspection of the resulting code. |
