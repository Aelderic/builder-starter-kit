---
name: design-agent-workflow
description: Plan a model-powered workflow that may use tools or take actions. Use to decide between ordinary code, a model call, a fixed workflow, and an agent, then define permissions, review points, and checks.
license: MIT
metadata:
  author: Anson Koh
  version: "1.0"
---

# Design an agent workflow

1. Write the user's input, desired outcome, and two representative examples. Use normal code for deterministic steps. Try one model call for a language task. Add model-directed tool choice only when a fixed sequence cannot cover a meaningful case.
2. For each tool, name its input, output, permitted scope, and failure result. Treat tool output as untrusted data. Enforce authorization and validate arguments outside the model. Use read-only tools while prototyping, and require explicit, scoped approval for external changes.
3. Set a step limit, time or cost budget, and stop condition. Describe what the user sees if a tool times out or returns incomplete data. For a write that may be retried, check what already happened and use an idempotency mechanism if available.
4. Return a short plan with the simplest viable design, the data and permission boundaries, and checks for success, tool failure, and unauthorized actions. Use a stub or test workspace for checks involving writes.
