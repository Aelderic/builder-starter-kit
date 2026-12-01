---
name: idea-to-spec
description: Turns a rough project idea into a one-page IDEA.md brief and a testable SPEC.md by interviewing the user one question at a time. Use when someone wants to start a new project, scope an idea, write a spec, PRD or requirements, or define acceptance criteria before any code is written.
license: MIT
metadata:
  author: Anson Koh
  version: "1.1"
---

# Idea to Spec

Help the user go from a vague idea to two files:
- `IDEA.md`: the problem, who has it, and the smallest version worth building
- `SPEC.md`: what "done" means, with numbered, testable acceptance criteria

Do not write application code in this skill.

If the user has no idea yet, ask what took them too long or annoyed them this week, or point them to `01-idea/IDEA-BANK.md` if the project has it. For a first build, favour ideas whose core logic is ordinary code (calculations, sorting, scheduling) over ideas that need an AI model inside the app, because they are easier to test.

## Steps

1. **Interview for IDEA.md.** Ask ONE question per message, in this order, and wait for each answer:
   1. What problem do you run into, and how often?
   2. Who has it? Start with the user themselves.
   3. What is the ONE core action, written as "X in → Y out"?
   4. What would you see or click that proves it works?
   5. What can we cut so it is demo-able in 48 hours? (Default: no login, payments or backend.)

   If the idea is too big for a weekend, say so kindly and propose a smaller version.
2. **Write IDEA.md** using `assets/IDEA.template.md`. Use the user's own words for the Problem section. Show it and ask for corrections.
3. **Clarify for the spec.** Ask up to 5 more questions, one at a time, only about things a coding agent would otherwise have to guess: data, edge cases, platform, limits, privacy.
4. **Write SPEC.md** using `assets/SPEC.template.md`:
   - User stories in "As a ..., I want ..., so that ..." form.
   - Scope as Must / Should / Won't.
   - 4–8 acceptance criteria numbered AC1, AC2, ... in Given / When / Then form. Each one must be checkable by running the app or a test, and at least one must cover bad input or an edge case (empty input, a past date, a duplicate).
   - Tech constraints that keep v0.1 small (for example: single page, no backend, no new dependencies).
   - Open questions that are still unresolved.

   Keep the spec to about one page.
5. **Self-review before handing over.** Flag and fix any acceptance criterion that cannot be tested, anything ambiguous, and any scope that will not fit in 48 hours.
6. **Hand off.** Save both files in the project root and suggest the next step: "Use the build-in-steps skill on SPEC.md."

## Rules

- One question per message during interviews. Keep questions short.
- Do not invent requirements the user did not agree to. Put them under Open questions instead.
- Prefer plain language over jargon; the user may be a first-year student.
- No application code, and no installing anything.
