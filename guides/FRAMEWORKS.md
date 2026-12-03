# Frameworks and tools for AI apps

Choose by the next thing your app needs to do. For a first build, save two example inputs and their expected outputs. A single model call or the [offline eval lab](../examples/meeting-notes-eval/README.md) is enough to start.

## Choose a starting point

| I need to… | Where to start | First thing to try |
|---|---|---|
| Call a hosted model | First-party quickstarts from [OpenAI](https://developers.openai.com/api/docs/quickstart), [Anthropic](https://platform.claude.com/docs/en/get-started), or [Google Gemini](https://aistudio.google.com/docs/get-started) | Send one synthetic club notice and extract its date. Keep the key on the server and check the provider’s [API pricing](../RESOURCES.md#choose-a-tool). |
| Stream text in a JavaScript or TypeScript app | [AI SDK — Vercel](https://ai-sdk.dev/docs/getting-started/nodejs) | Run the streaming chat example before connecting it to a UI. The linked tutorial uses Vercel AI Gateway. |
| Give a model one callable tool | [LangChain — LangChain](https://docs.langchain.com/oss/python/langchain/quickstart), [Agents SDK — OpenAI](https://openai.github.io/openai-agents-python/quickstart/), or [Agent Development Kit — Google](https://adk.dev/get-started/python/) | Give the agent a read-only function that looks up a room in a sample timetable. Check which tool it called and the answer it returned. Start with the SDK that fits your provider and language. |
| Pause, resume, or branch a multi-step task | [LangGraph — LangChain](https://docs.langchain.com/oss/python/langgraph/quickstart) | Split a draft-and-review workflow into steps. Save the state and pause for human review before publishing. |
| Answer questions about my own documents | [LlamaIndex starter — LlamaIndex and contributors](https://developers.llamaindex.ai/python/framework/getting_started/starter_example/) | Index two shareable club documents, ask a question, and inspect the retrieved passage. The [local version](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) runs both the language model and the embeddings locally. |
| Connect existing apps with a visual workflow | [n8n’s first workflow — n8n](https://docs.n8n.io/build-your-first-workflow) or [Make’s first scenario — Make](https://help.make.com/create-your-first-scenario) | Run one sample record through the steps. Inspect the destination and permissions before enabling a scheduled write. Check [n8n plans](https://n8n.io/pricing/) or [Make plans](https://www.make.com/pricing). |

## Check what the app did

- **Compare prompts or models.** Run the same saved examples and assertions for both versions. Start in the [kit eval lab](../examples/meeting-notes-eval/README.md), then try [Promptfoo’s getting-started guide](https://www.promptfoo.dev/docs/getting-started/). Promptfoo was founded by [Ian Webster and Michael D’Angelo](https://www.promptfoo.dev/blog/promptfoo-joining-openai/).
- **Inspect a run step by step.** A trace records the steps, tool calls, and timing for one request. Use shareable data to trace your room lookup and see where a failure began. [Langfuse Lite — Langfuse team](https://langfuse.com/docs/langfuse-lite)
- **Try a local model.** Download a model that fits your computer and test it on the same examples. Local generation speed depends on the model and hardware. [Ollama quickstart — Ollama](https://docs.ollama.com/quickstart)

## What developers reported using

Of the 4,400 respondents to Stack Overflow’s 2026 orchestration question, 30.2% reported using LangChain, 23.8% OpenAI Agents SDK, and 18.8% LangGraph in the previous year. Respondents could select multiple tools. Use those figures to find established communities, then choose by the problem you need to solve. [Survey data](https://survey.stackoverflow.co/2026/ai/data) · [Survey methodology](https://survey.stackoverflow.co/2026/methodology)
