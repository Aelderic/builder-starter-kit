# Spec · [Project name] v0.1

Use the idea brief to fill one page. Replace the examples and prompts below. The [completed FinalsPlanner spec](https://github.com/Aelderic/builder-starter-kit/blob/main/examples/finals-planner/SPEC.md) shows how the pieces fit together.

## 1. Goal

What will one user be able to do when the first version works?

## 2. Users

Who will use it, on which device, and in what situation?

## 3. User stories

- As a [user], I want to [take an action] so I can [get an outcome].

## 4. Scope (MoSCoW)

This kit uses three priorities from [MoSCoW prioritization, Agile Business Consortium](https://www.agilebusiness.org/resource/what-is-moscow-prioritization/).

- **Must** — The first demo needs this to work.
- **Should** — Valuable once the Must items work.
- **Won’t this time** — Park this for a later version.

## 5. Acceptance criteria

Number 4–8 observable checks. Cover every Must and include one bad input. *Given* sets the scene, *when* names the action, and *then* states the result. [Cucumber’s Gherkin reference](https://cucumber.io/docs/gherkin/reference/)

- **AC1** — Given [starting condition], when [action], then [observable outcome].
- **AC2** — Given [invalid input], when [action], then [message or safe outcome].

For example, given a four-hour daily cap, when a student generates a plan, then every day shows at most four study hours.

## 6. Tech constraints

List the constraints your checks depend on, such as supported devices, offline use, keyboard access, or where data can be stored.

## 7. Out of scope

Name any project area the work should leave alone.

## 8. Open questions

List decisions that would change the behavior. Resolve any that affect the first task.

## Spec review prompt

> Read IDEA.md and SPEC.md together. Which Must has no check? Is any result ambiguous? What could we cut and still demo the core action this weekend? Suggest specific edits.
