# SPEC.md: FinalsPlanner v0.1

## 1. Goal
Help a student turn a list of final exams into a balanced, day-by-day study plan they can import into their calendar.

## 2. Users
Undergraduate students with 3–6 finals within about three weeks, using a laptop browser.

## 3. User stories
- As a student, I add each exam (course, date, difficulty 1–3) so the planner knows what is coming.
- As a student, I set the most hours I can study per day so the plan is realistic.
- As a student, I see a day-by-day plan from my start date to my last exam.
- As a student, I download the plan as an `.ics` file and import it into Google, Apple or Outlook Calendar.

## 4. Scope (MoSCoW)
**Must**
- Add and remove exams; set a start date and a daily hour cap
- Generate the plan and show it by day
- Download the plan as `.ics`
- Validate input and explain errors in plain language

**Should**
- Give harder courses more hours
- Spread each course over several days (spaced review)
- Remember my inputs after a page refresh (browser storage)

**Won't** (v0.1)
- Syllabus PDF parsing, accounts, sync, sharing, notifications, mobile app

## 5. Acceptance criteria
- **AC1**: Given a daily cap of N hours, when I generate a plan, then no day has more than N study hours.
- **AC2**: Given an exam on date D, then no study block for that course is scheduled on or after D.
- **AC3**: When I click "Download .ics" and import the file into Google Calendar, then it imports without errors, with one "Study: <course>" event per block and an all-day "EXAM: <course>" event per exam.
- **AC4**: Given two exams on the same day, one difficulty 3 and one difficulty 1, and at least 5 study days, then the difficulty-3 course gets more study hours.
- **AC5**: Given at least 2 study days before an exam, then that course is studied on at least 2 different days.
- **AC6**: Given an exam dated on or before the start date, when I generate a plan, then I see an error and no plan is generated.

## 6. Tech constraints
- Plain HTML, CSS and JavaScript in `index.html` + `planner.js`. No build step and no dependencies.
- Scheduling logic lives in pure functions in `planner.js`, testable with `node test.js`.
- No network calls; all data stays in the browser.
- Study blocks are 1 hour, starting at fixed times (9:00, 10:00, 11:00, 13:00, ...). Times are in the user's local time zone.

## 7. Out of scope
Everything under **Won't**. Do not add a backend, a framework, or any analytics.

## 8. Open questions
- Should weekends have a different daily cap? (v0.2)
- Should block length be adjustable (e.g. 45 or 90 minutes)? (v0.2)
