# Ship your first project

Give a classmate a working link and one task to try. For a browser-only app like FinalsPlanner, GitHub Pages can serve the same HTML and JavaScript you tested locally.

## Publish a static app

1. Choose a repository you own. GitHub Free supports Pages from public repos. If you use the full starter kit, create a `docs/` folder at the top level and copy `examples/finals-planner/index.html` **and** `planner.js` into it. For your own app, include its stylesheet, scripts, and other assets beside its entry point using the paths it expects.
2. Open `docs/index.html` locally and try the core action. Review the files for credentials or personal data. Commit and push the files to your publishing branch.
3. On GitHub, open **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, your branch (usually `main`), and **/docs**. Select **Save**. If you keep a standalone app’s entry point at the repository root, choose **/ (root)** instead.
4. Open **Visit site** when the deployment finishes. Publishing can take up to ten minutes. Give a classmate the published site URL and one sample input to try. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Pages serves public browser files. If your app needs a private API key, keep the model call on a server or publish a demo using saved outputs. [Secrets and browser code](SAFETY.md)

## Write a README someone can use

Copy this outline into your own README and fill in the brackets.

```markdown
# [Project name]

[Who it helps, and what they can do with it.]
[Link to the live demo]

## Try it
[One sample input, the steps to run it, and the expected result.]

## Build and check
[What to install, the run command, and the test command.]
[Link to the spec and task plan. Name any manual checks.]

## Credits and license
[Credit collaborators, tools, and reused assets. Include applicable notices.]
```

## Demo the result

In a 60-second recording, give the problem 10 seconds, the working example 40, and the result and link 10. Use synthetic or shareable inputs. For a portfolio, use measurements you can reproduce. A FinalsPlanner example would be “Built a JavaScript study planner and verified that three sample exams produce 54 study blocks. Wrote seven automated checks for scheduling, validation, and calendar export.”

Ask a classmate to try the README without coaching. Turn the first point of confusion into a small task and a check. If you take the project to a hackathon, check its rules on prior work and AI tools. [Student events](LEARNING-PATH.md)
