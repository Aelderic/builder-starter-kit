---
name: idea-to-spec
description: Turn a rough project idea into a one-page idea brief and a testable spec. Use when someone wants to scope a student project, define its requirements, or agree on acceptance criteria before coding.
license: MIT
metadata:
  author: Anson Koh
  version: "1.2"
---

# Idea to spec

1. Read any brief the user supplied. Interview them one question at a time about what is still missing. Establish who has the problem, what they do today, what goes in, and what successful output looks like. If needed, ask what took too long this week.
2. Draft `IDEA.md` from the [idea template](assets/IDEA.template.md) using the user’s words. Choose a version they can demo in a weekend and set aside features they want later.
3. Clarify decisions that affect behavior, platform, data handling, or limits. Draft `SPEC.md` from the [spec template](assets/SPEC.template.md). Agree on the Must, Should, and Won’t items.
4. Number 4–8 observable acceptance criteria. Cover every Must, one ordinary input, and at least one invalid or ambiguous input. Give each check a result a student can recognize. Record undecided requirements as open questions.
5. Deliver the two files together in the project root, or provide their Markdown in chat. Replace the template prompts with the student’s answers. Hand off the agreed spec for task planning.
