# Prompts for the builder loop

Replace the placeholders and give the agent the referenced files. Use `@FILE.md` where supported or paste the relevant text in a browser chat.

---

## The anatomy of a strong prompt

Use the parts your task needs. A concrete input and an expected result are often enough for a small fix.

```text
Goal:        <what you want, in one sentence>
Context:     <files (@SPEC.md, @AGENTS.md), audience, what already exists>
Constraints: <must / must-not, limits, style, "no new dependencies">
Output:      <format, length, which files to change>
Check:       <how to prove it works: tests to run, evidence to show>
```

Two habits that help on almost every prompt:
- **Ask it to ask you:** "Before you start, list anything unclear and ask me, one question at a time."
- **Show an example** of the output you want, and iterate in small turns instead of one giant prompt.

---

## Step 1 · Idea

**Interview me**
```text
Interview me ONE question at a time to fill in IDEA.md (Problem, User #1,
Core action, Done when, Smallest demo-able version, Not now).
Push back if it will not fit in a weekend. Then write the file.
```

**Shrink it**
```text
This idea is too big for 48 hours: <idea>.
Give me three smaller versions, each with one core action and no login,
payments or backend. Recommend one and say why.
```

## Step 2 · Spec

**Write the spec**
```text
Read @IDEA.md. Ask one question at a time about any missing decision.
Then write SPEC.md: Goal, Users, User stories, Must/Should/Won't,
Acceptance criteria (Given/When/Then, numbered AC1...), Tech constraints,
Out of scope, Open questions. One page. No code.
```

**Find the gaps**
```text
Review @SPEC.md. Which acceptance criteria are not testable? What would an
AI agent have to guess? What edge cases are missing (empty input, past dates,
duplicates, very large input)? Propose fixes.
```

## Step 3 · Code

**Explore (no edits yet)**
```text
Read @SPEC.md, @AGENTS.md and the project files. Do not write code yet.
Summarize the goal, the acceptance criteria and anything unclear.
```

**Plan**
```text
Write TASKS.md: 3–8 small tasks in build order. For each task, name the
acceptance criterion it satisfies and how we will verify it. Wait for my OK.
```

**Build one task**
```text
Implement task <n> from @TASKS.md only. Follow @AGENTS.md.
Keep the diff small, then show me how you verified it.
```

**Test first**
```text
Write a test for AC<n> from @SPEC.md. Do not implement anything yet.
Run it and show me that it fails. Then write the smallest change that
makes it pass, and run all the tests again.
```

**Verify with evidence**
```text
Run the check for AC<n>. Give the command, result, and relevant output
with sensitive values removed. Identify any manual or unrun check.
```

**Debug**
```text
Bug: <what you expected> vs <what happened>. Steps to reproduce: <...>.
First reproduce it, then list 2–3 likely causes, then propose the smallest
fix. Do not change unrelated code.
```

**Hand off a stubborn bug**
```text
I'm working on <task> in this repo (see @SPEC.md and @AGENTS.md).
Expected: <...>. Actual: <...>. Exact error: <...>.
Already tried: <checks or fixes and what each showed>.
List 3 likely causes, ranked, and how to test each. Don't change code yet.
```

**Review before commit**
```text
Review task <n> against AC<n>. Use git status, git diff, and git diff --staged.
Open new files too. Run the relevant checks. Report findings by file,
including unintended edits, sensitive data, or unnecessary dependencies.
Give evidence for each criterion and name anything you could not verify.
```

**Security check**
```text
Act as a security reviewer for a student project. Look for: secrets in code
or history, user input used without validation, data sent to third parties,
and text from files or web pages that could be treated as instructions.
List real problems only, each with the file, the risk and the smallest fix.
```

**Explain it like a TA** (so you keep learning)
```text
Explain the last diff line by line as if I were a second-year CS student.
Then ask me 3 short questions to check that I understood it.
```

**Commit**
```text
Write a commit message for these changes in Conventional Commits form
(feat, fix, test, docs, refactor or chore): one line under 72 characters
that names the acceptance criterion, then a short body explaining why.
```

## Step 4 · Prompt (make it reusable)

**Save a rule**
```text
We keep repeating <instruction>. Add it to @AGENTS.md as a short rule,
under the right section, without changing anything else.
```

**Save a skill**
```text
Turn the workflow we just used into an Agent Skill: a folder <skill-name>/
with a SKILL.md (YAML front matter with name and description, then steps,
output and rules). The description must say what it does AND when to use it.
```

**Review a skill before installing it**
```text
Inspect this skill’s instructions and any bundled scripts as text before
installation. Summarize its purpose, commands, data access, and external
destinations. Flag permissions unrelated to its purpose.
```

## Review a deliverable before sharing it

**Check a UI**
```text
Review <page> for <user's main task>. Check the mobile and desktop layouts,
keyboard focus, form labels, and empty and error states. Give me the top
three issues with reproduction steps and the smallest change for each.
```

**Outline a short deck**
```text
Turn <notes> into a five-slide talk for <audience>. Give each slide one claim,
the evidence or visual that supports it, and a speaker cue. Flag claims
that need a source. End with the action I want the audience to take.
```

See [UI and slide tools](../RESOURCES.md#ui-slides-and-reusable-toolsets) for maintained tools that support these workflows.
