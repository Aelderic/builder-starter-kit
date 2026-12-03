# Six prompt templates for AI features

These are original workshop examples. Replace the bracketed inputs, try a normal case and a difficult one, and keep the outputs so you can compare changes. Each source links to a technique or worked example from its creator.

## 1. Answer from supplied sources

> Using only [numbered excerpts], answer [question]. Place the supporting excerpt ID after each factual claim. If the excerpts disagree, identify both. If the information is missing, say what you would need.

**Try it.** Open the cited passage. Does it support the whole claim? Try one unanswerable question. [Citations example — Anthropic’s Claude Cookbook](https://platform.claude.com/cookbook/misc-using-citations)

## 2. Extract structured facts

> Read [club notice]. Return one JSON object with title, date, and room. Use YYYY-MM-DD only if the notice states a full date. Use null for missing fields. If the notice describes no event, return null.

**Try it.** Try a notice with a room and no date. Validate both the JSON shape and the facts. If the app needs a fixed output shape, enforce its schema in code. [Structured outputs — OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs)

## 3. Classify feedback using examples

> Classify [feedback] as bug, request, or question. “Export freezes” → bug. “Add PDF export” → request. “Where is export?” → question. If more than one label fits, return needs_review. Output only the label.

**Try it.** Try previously unseen wording and one message that combines a request with a bug. [Classification with Claude — Garvan Doyle](https://platform.claude.com/cookbook/capabilities-classification-guide) · [Few-shot examples — Google](https://aistudio.google.com/docs/prompting-strategies)

## 4. Design an eval

> For [feature] and [failure to avoid], draft five synthetic cases covering typical, ambiguous, missing, contradictory, and irrelevant input. Give each a case ID, expected behavior, and a check a reviewer can run.

**Try it.** Verify the proposed answers yourself. Keep a few cases out of prompt development for a final check. [Evaluation guidance — OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices) · [Try the kit’s offline eval](../examples/meeting-notes-eval/README.md)

## 5. Compare two revisions

> Using [source material] and [rubric], judge anonymous outputs [A] and [B] for factual support and completeness. Identify the decisive difference. Return A, B, tie, or insufficient evidence.

**Try it.** Swap the order and repeat. Have a person resolve disagreements, and use deterministic checks for exact facts. [LLM-as-a-judge research — Zheng and colleagues](https://proceedings.neurips.cc/paper_files/paper/2023/hash/91f18a1287b398d378ef22505bf41832-Abstract-Datasets_and_Benchmarks.html)

## 6. Save and version a working prompt

> Turn [working interaction] into a reusable template with named inputs, the output format, and what to do when information is missing. Show one approved example. Explain what changed from [previous version] and propose one separate regression case.

**Try it.** Store the template beside its tests. Run the same cases on both versions and record the failure that motivated the change in the commit. [Prompt versioning — OpenAI](https://developers.openai.com/api/docs/guides/prompting) · [Prompt evolution in software repositories — Tafreshipour and colleagues](https://arxiv.org/abs/2412.17298)
