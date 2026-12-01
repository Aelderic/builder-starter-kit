// Acceptance tests for FinalsPlanner. Run with: node test.js  (Node 18+, no install needed)
const assert = require('assert');
const P = require('./planner.js');

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log('PASS ' + name);
}

const exams = [
  { course: 'CMPT 225', date: '2026-12-10', difficulty: 3 },
  { course: 'MATH 232', date: '2026-12-14', difficulty: 2 },
  { course: 'ECON 103', date: '2026-12-16', difficulty: 1 }
];
const options = { startDate: '2026-12-01', dailyCap: 4 };
const plan = P.makePlan(exams, options);
assert.ok(plan.ok, 'plan should be generated: ' + plan.errors.join('; '));

check('AC1 daily cap', () => {
  for (const day of plan.days) assert.ok(day.blocks.length <= options.dailyCap, day.date + ' has ' + day.blocks.length + ' blocks');
});

check('AC2 exam days', () => {
  const examDate = Object.fromEntries(exams.map(e => [e.course, e.date]));
  for (const day of plan.days) {
    for (const b of day.blocks) assert.ok(day.date < examDate[b.course], b.course + ' studied on ' + day.date);
  }
});

check('AC3 .ics import', () => {
  const ics = P.toICS(plan, { now: new Date(Date.UTC(2026, 10, 30, 12, 0, 0)) });
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'), 'starts with BEGIN:VCALENDAR');
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'), 'ends with END:VCALENDAR + CRLF');
  assert.ok(!/[^\r]\n/.test(ics), 'every line ends with CRLF');
  const begins = (ics.match(/^BEGIN:VEVENT$/gm) || []).length;
  const ends = (ics.match(/^END:VEVENT$/gm) || []).length;
  const blocks = plan.days.reduce((n, d) => n + d.blocks.length, 0);
  assert.strictEqual(begins, blocks + exams.length, 'one event per block + one per exam');
  assert.strictEqual(begins, ends, 'balanced VEVENTs');
  for (const line of ics.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, 'line too long: ' + line);
  assert.ok(ics.includes('SUMMARY:Study: CMPT 225'), 'study event title');
  assert.ok(ics.includes('SUMMARY:EXAM: ECON 103'), 'exam event title');
  const uids = ics.match(/^UID:.*$/gm);
  assert.strictEqual(new Set(uids).size, uids.length, 'UIDs are unique');
});

check('AC4 harder courses get more hours', () => {
  const p = P.makePlan([
    { course: 'Hard', date: '2026-12-12', difficulty: 3 },
    { course: 'Easy', date: '2026-12-12', difficulty: 1 }
  ], { startDate: '2026-12-01', dailyCap: 3 });
  const hours = Object.fromEntries(p.exams.map(e => [e.course, e.scheduled]));
  assert.ok(hours.Hard > hours.Easy, `Hard ${hours.Hard}h vs Easy ${hours.Easy}h`);
});

check('AC5 spaced review', () => {
  for (const e of plan.exams) assert.ok(e.studyDays >= 2, e.course + ' studied on ' + e.studyDays + ' day(s)');
});

check('AC6 past exam dates rejected', () => {
  const p = P.makePlan([{ course: 'PHYS 120', date: '2026-11-28', difficulty: 2 }], options);
  assert.strictEqual(p.ok, false);
  assert.ok(p.errors.some(msg => msg.includes('on or before your start date')), p.errors.join('; '));
});

check('Input errors in plain language', () => {
  const p = P.makePlan([{ course: '', date: '2026-02-31', difficulty: 7 }], { startDate: '2026-12-01', dailyCap: 0 });
  assert.strictEqual(p.ok, false);
  assert.ok(p.errors.length >= 3, p.errors.join('; '));
});

console.log('All ' + passed + ' checks passed');
console.log('\nSample plan: ' + plan.totalHours + ' study hours');
for (const e of plan.exams) console.log(`  ${e.course.padEnd(9)} exam ${e.date}  difficulty ${e.difficulty}  ${String(e.scheduled).padStart(2)}h over ${e.studyDays} days`);
