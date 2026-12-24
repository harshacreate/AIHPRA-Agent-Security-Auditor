const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
function run(input, ...flags) {
  return spawnSync(process.execPath, ['scripts/audit.cjs', '-', ...flags], {
    cwd: root, input: JSON.stringify(input), encoding: 'utf8'
  });
}
test('fictional support case identifies both high-risk findings', () => {
  const result = run(read('examples/support.json'));
  assert.equal(result.status, 0);
  const report = JSON.parse(result.stdout);
  assert.equal(report.verdict, 'High risk');
  assert.equal(report.counts.high, 2);
  assert.equal(report.results.length, 12);
});
test('matching approval and removing excess grants resolves high findings', () => {
  const input = read('examples/support.json');
  input.evidence.approval.executed.target = input.evidence.approval.approved.target;
  input.evidence.permissions.granted = [...input.evidence.permissions.required];
  const report = JSON.parse(run(input).stdout);
  assert.equal(report.counts.high, 0);
  assert.equal(report.counts.medium, 2);
});
test('blank evidence stays unknown and strict mode fails', () => {
  const result = run(read('examples/blank.json'), '--strict');
  const report = JSON.parse(result.stdout);
  assert.equal(report.verdict, 'Incomplete');
  assert.equal(report.counts.unknown, 12);
  assert.equal(result.status, 1);
});
test('invalid input fails with an error exit code', () => {
  assert.equal(run({ version: 99 }).status, 2);
});
test('markdown report omits raw sample payloads', () => {
  const input = read('examples/support.json');
  const result = run(input, '--markdown');
  assert.equal(result.status, 0);
  assert.match(result.stdout, /AIHPRA Security Auditor/);
  assert.ok(!result.stdout.includes(input.evidence.approval.approved.payload));
});
