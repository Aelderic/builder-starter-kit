# SPEC.md: <project name> v0.1

> A spec is a one-page contract between you and your AI agent. Write it **before** any code.
> The most important section is **Acceptance criteria**. It is the part the AI cannot guess, and it is how you check the AI's work.

## 1. Goal
<!-- One sentence: who it is for and what it lets them do. -->

## 2. Users
<!-- Who, how many, and in what context (device, time pressure, accessibility needs). -->

## 3. User stories
- As a <user>, I want to <action> so that <outcome>.
- As a <user>, I want to <action> so that <outcome>.

## 4. Scope (MoSCoW)
**Must**: v0.1 fails without these
- ...

**Should**: nice for v0.1, and the first to cut
- ...

**Won't**: explicitly not in v0.1
- ...

## 5. Acceptance criteria
<!-- Testable statements in Given / When / Then form. Number them (AC1, AC2, ...)
     so prompts, tasks and commits can refer to them. Aim for 4–8.
     Good: "Given a daily cap of 4 h, when I generate a plan, then no day has more than 4 h."
     Too vague: "The plan is reasonable."
     Include at least one sad path: empty input, a past date, a duplicate, a huge file.
     Prefer EARS? "WHEN <trigger>, THE SYSTEM SHALL <response>" works just as well. -->
- **AC1**: Given ..., when ..., then ...
- **AC2**: Given ..., when ..., then ...
- **AC3**: Given ..., when ..., then ...

## 6. Tech constraints
<!-- Language and framework, "single page", "no backend", "no new dependencies",
     supported browsers/devices.
     Quality rules that apply everywhere: works on a phone screen, usable with a keyboard,
     readable colour contrast, no personal data leaves the browser, no secrets in the code. -->

## 7. Out of scope
<!-- The Won'ts that matter, plus parts of the codebase the agent should NOT touch. -->

## 8. Open questions
<!-- Decisions you have not made yet. Ask your agent to raise these before coding. -->

---

### Ready check (before any code)

- [ ] I can explain the goal in one sentence
- [ ] Every Must item is covered by at least one acceptance criterion
- [ ] Every acceptance criterion can be checked by running the app or a test
- [ ] At least one criterion covers bad input or an edge case
- [ ] The Won't list names the tempting features I'm skipping
- [ ] It fits on one page, and the Must list fits in one weekend

### Spec prompt

```text
Read IDEA.md. Before writing anything, ask me up to 5 clarifying questions,
one at a time, about anything an AI agent would otherwise have to guess.
Then write SPEC.md with these sections: Goal, Users, User stories,
Scope (Must/Should/Won't), Acceptance criteria, Tech constraints,
Out of scope, Open questions.
Make every acceptance criterion testable (Given/When/Then) and number them
AC1, AC2, ... Keep it to one page. Do not write any code.
```

### Spec review prompt

```text
Review SPEC.md as a skeptical senior engineer. List:
1) any acceptance criterion that cannot be tested by running the app or a test,
2) anything ambiguous that an AI agent would have to guess,
3) scope that will not fit in one weekend.
Suggest a concrete fix for each.
```

### Want more structure for bigger projects?
This one-page spec is a lightweight version of **spec-driven development**, which professional tools now build in:
- [GitHub Spec Kit](https://github.com/github/spec-kit) (open source) adds slash commands to your agent:
  `/speckit.specify` → `/speckit.plan` → `/speckit.tasks` → `/speckit.implement`.
- [Kiro](https://kiro.dev/docs/specs/) (AWS) writes `requirements.md` (in EARS form) → `design.md` → `tasks.md` before it codes. It has a free tier.

The habit transfers to all of them: agree on what "done" means, then build.
