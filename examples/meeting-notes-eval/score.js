const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { isDeepStrictEqual } = require('node:util');

const cases = require('./cases.json');

function sortActions(actions) {
  // Order is irrelevant. Keep every field so missing or invented data fails.
  const title = action => typeof action?.task === 'string' ? action.task : '';
  return [...actions].sort((a, b) => title(a).localeCompare(title(b)));
}

function score(outputs) {
  if (outputs === null || typeof outputs !== 'object' || Array.isArray(outputs)) {
    throw new Error('Expected a JSON object keyed by case ID.');
  }

  const unknown = Object.keys(outputs).filter(id => !cases.some(testCase => testCase.id === id));
  if (unknown.length) throw new Error('Unknown case IDs: ' + unknown.join(', '));

  let passed = 0;
  for (const { id, expected } of cases) {
    const actual = Object.hasOwn(outputs, id) ? outputs[id] : undefined;
    if (Array.isArray(actual) && isDeepStrictEqual(sortActions(actual), sortActions(expected))) {
      console.log('PASS ' + id);
      passed++;
    } else {
      console.log('FAIL ' + id);
      console.log('  expected: ' + JSON.stringify(expected));
      console.log('  received: ' + (actual === undefined ? '(missing case)' : JSON.stringify(actual)));
    }
  }
  console.log(passed + '/' + cases.length + ' cases passed');
  return passed === cases.length;
}

try {
  const path = process.argv[2] ?? join(__dirname, 'baseline.json');
  const outputs = JSON.parse(readFileSync(path, 'utf8'));
  if (!score(outputs)) process.exitCode = 1;
} catch (error) {
  console.error('Could not score outputs: ' + error.message);
  process.exitCode = 1;
}
