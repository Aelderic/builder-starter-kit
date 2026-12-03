# 24 student-sized projects

Pick a problem you see each week. Change the user, input, or output until you have something you could demo in a weekend.

**AI inside?** describes the finished app. **No** means ordinary code can implement the rules. **Yes** means the suggested version uses a model. Start those projects with sample inputs and expected answers. You can test with saved outputs before connecting a hosted or local model. [Offline eval lab](../examples/meeting-notes-eval/README.md)

## Study

| Idea | Core action | Smallest version | AI inside? |
|---|---|---|---|
| Finals planner | exam dates + difficulty in → daily study plan + calendar file out | Try the [worked example](../examples/finals-planner/README.md), then add group study slots | No |
| Grade target calculator | course weights + marks so far in → mark needed on the final for each target grade | One page, one course, results for A / B / pass | No |
| Syllabus deadline extractor | course outline text in → table of deadlines + `.ics` file out | Paste the text of one outline; you confirm each date before export | Yes |
| Notes to flashcards | your lecture notes in → question/answer cards as a CSV for Anki or Quizlet | 20 cards from one page of notes, with a "keep / edit / drop" review step | Yes |

## Campus life

| Idea | Core action | Smallest version | AI inside? |
|---|---|---|---|
| Study spot finder | study spots (hours, noise, outlets) in → best spot open right now | A JSON file you fill in for 10 spots, with filters | No |
| Chore rotation | roommates + chores in → fair weekly rotation + calendar reminders | 4 people, 6 chores, no one gets the same chore twice in a row | No |
| "Leave by" helper | class timetable + commute minutes in → what time to leave each day | Fixed commute times, no live transit data | No |
| Club events digest | event posts you paste in → this week's events sorted by day | Paste 10 posts and get one clean list with dates checked by you | Yes |

## Money

| Idea | Core action | Smallest version | AI inside? |
|---|---|---|---|
| Split the bills | shared expenses in → who owes whom, in the fewest payments | 3–5 roommates, with net balances that add up to $0.00 | No |
| Student budget | monthly income + spending CSV in → category totals + "safe to spend this week" | Import a synthetic CSV with five transactions | No |
| Meal-prep grocery list | weekly meal plan in → combined grocery list with quantities | 7 dinners from a recipe file you write; duplicates merged | No |
| Price-per-unit checker | prices + package sizes in → cheapest option per item | Enter 2–4 options per item; correct unit conversions | No |

## Clubs and community

| Idea | Core action | Smallest version | AI inside? |
|---|---|---|---|
| Volunteer shift scheduler | volunteers + availability in → shift schedule with no double-booking | One event day, 10 volunteers, 6 shifts | No |
| Event check-in | attendee list in → QR codes + a check-in page that counts arrivals | Works offline in one browser; exports a CSV | No |
| Meeting notes to action items | meeting notes in → action items with owner and due date | Try the [six sample notes](../examples/meeting-notes-eval/cases.json) and approve each item | Yes |
| Bilingual poster helper | event details in → poster text in English and French + a review checklist | A fluent speaker reviews every line before printing | Yes |

## Career

| Idea | Core action | Smallest version | AI inside? |
|---|---|---|---|
| Co-op application tracker | applications in → pipeline view with next action and deadline | Add / edit / filter, stored in the browser | No |
| Portfolio page generator | your projects in a YAML or JSON file → a one-page site for GitHub Pages | 3 projects, one layout, mobile-friendly | No |
| Mock interview timer | question list in → random question, 2-minute timer and notes | Behavioural questions only; notes export to Markdown | No |
| Resume bullet coach | what you did, in your own words → 3 bullet options in action + result form | Only rewrites facts you provide, never invents numbers | Yes |

## Accessibility and wellbeing

| Idea | Core action | Smallest version | AI inside? |
|---|---|---|---|
| Colour contrast checker | text and background colours in → WCAG contrast ratio + pass/fail | Check five colour pairs against [W3C’s contrast criteria](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | No |
| Readability checker | your writing in → long sentences highlighted + a reading-level estimate | One standard formula, explained on the page | No |
| Focus session planner | study time available in → work/break schedule with gentle reminders | Pomodoro-style blocks you can adjust | No |
| Habit tracker | habits + daily check-ins in → streaks and a weekly summary | 3 habits, stored in the browser, no account | No |

---

## Pick one in 5 minutes

Score each idea you like from 1 (low) to 3 (high), then pick the highest total.

| Question | 1 | 3 |
|---|---|---|
| **Pain:** how often does this annoy me or someone I know? | Rarely | Every week |
| **Testable:** can I write acceptance criteria I can check? | Hard to say | Easy to check |
| **Size:** does the smallest version fit in one weekend? | Not really | Yes, easily |
| **Data:** can I make or share a sample input? | No | Yes, today |
| **Fun:** would I enjoy showing it to a friend? | Meh | Definitely |

Ties? Choose the one with an **AI inside = No** label for your first build. Then write it up with the template in [`IDEA.md`](IDEA.md) or the [idea-to-spec skill](../skills/idea-to-spec/SKILL.md).
