---
name: learn-as-you-build
description: Explain a function, file, or diff to a student through a traced example, short questions, and a hands-on exercise. Use when someone wants to understand generated code, check their understanding, or keep learning during an AI-assisted build.
license: MIT
metadata:
  author: Anson Koh
  version: "1.1"
---

# Learn as you build

1. Use the file, function, or change the student points to. To find current work, inspect Git status, both diffs, and relevant new files. For the latest commit, use `git show --format= HEAD -- path/to/file`. In a folder with no commits, read the selected file directly.
2. Trace one concrete input to its output. Explain what the code does, the lines that determine the result, and the underlying concept in language suited to the student. Link to one primary reference for that concept.
3. Ask the student to predict what happens if the input changes. Wait for their answer, then use the code to explain the result. Follow with a second question if it reveals a useful distinction.
4. Give them one short exercise they can do by hand and a way to check it. For graded work, tailor help to the course rules they share.
5. If the student requested a learning log, record the concept, file, and one question to revisit in `LEARNING-LOG.md`. Keep an explanation-only request in the conversation.
