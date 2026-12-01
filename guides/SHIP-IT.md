# SHIP-IT.md: from "works on my laptop" to something people can use

A project nobody can open doesn't help you or anyone else. Shipping takes about an hour, and it's the part employers, hackathon judges and friends actually see.

---

## 1. Put it online for free (GitHub Pages)

Works for any static site: HTML, CSS and JavaScript with no server, like the FinalsPlanner example.

1. Push your project to a GitHub repository. Make sure `index.html` is in the root folder.
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
4. After a minute or two, your site is live at `https://<your-username>.github.io/<repo-name>/`.

Good to know:
- On a free GitHub account, Pages works with **public** repositories. Verified students get GitHub Pro through the [Student Developer Pack](https://education.github.com/pack).
- **A Pages site is public,** and so is every line of its JavaScript. Never put API keys or personal data in it.
- Need a backend or a database? Most first builds don't. Finish v0.1 without one, then look at the free tiers in the Student Developer Pack.

## 2. Write a README that explains it in 30 seconds

Copy this into `README.md` and fill it in:

```markdown
# <Project name>

<One sentence: what it does and who it's for.>

**Try it:** <link to the live site> · **Demo (60 s):** <link to the video>

![Screenshot of <project name>](screenshot.png)

## Why I built it
<The problem, in two or three sentences. Who has it, and how often?>

## What it does
- <Feature> (AC1)
- <Feature> (AC2)
- <Feature> (AC3)

## How I built it
- Started from a one-page [idea](IDEA.md) and [spec](SPEC.md) with <n> acceptance criteria
- Built in <n> small tasks ([TASKS.md](TASKS.md)), each verified by automated tests (`<test command>`)
- Tools: <language / framework>, <AI agent(s)> for <what you used them for>

## What I learned
<Two or three honest bullets: a concept, a mistake, a surprise.>

## What's next
<The top items from your Should and Won't lists.>

## License
MIT
```

Linking your spec and tests is a small detail that stands out. It shows you can plan and check work, not just generate it.

## 3. Record a 60-second demo

- **0–10 s:** the problem, in one sentence.
- **10–50 s:** the core action, live. Show input going in and the result coming out.
- **50–60 s:** what's next, and the link.

Use your computer's built-in recorder: **Shift-Command-5** on a Mac, or the **Record** option in Windows' Snipping Tool. One take with real data beats a polished slideshow.

## 4. Add it to your resume and LinkedIn

A strong bullet names what you built, who it's for, how, and a result:

> Built FinalsPlanner, a browser app that turns exam dates into a daily study plan and calendar file, using JavaScript and a spec-driven, AI-assisted workflow; 6 acceptance criteria covered by automated tests.

- Use real numbers only: users, tests, time saved. Never invent them.
- Be ready to explain any line of the code and why you made each choice. Interviewers ask.
- If someone asks how you used AI, say so plainly. Describing a disciplined workflow (spec, small steps, tests, review) is a strength.

## 5. Get feedback, then ship v0.2

1. Ask three people to use it while you watch. Don't help them.
2. Write down every place they hesitate or get stuck.
3. Turn the top problems into new acceptance criteria, update `SPEC.md`, and run the loop again.

## 6. Take it to a hackathon

Hackathons are the fastest way to practise the whole loop under time pressure, and most student events are free. Canadian events for winter 2027 are listed in [`LEARNING-PATH.md`](LEARNING-PATH.md). Check each event's rules on AI tools and on code written before the event.

---

### Sources
- GitHub Docs. *Creating a GitHub Pages site* and *Configuring a publishing source.* https://docs.github.com/en/pages
- GitHub Education. *Student Developer Pack.* https://education.github.com/pack
