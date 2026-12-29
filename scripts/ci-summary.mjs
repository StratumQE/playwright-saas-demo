// Turns Playwright's JSON report into a Markdown summary for the GitHub run page.
// Usage: node scripts/ci-summary.mjs results.json >> "$GITHUB_STEP_SUMMARY"
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? 'results.json';
const report = JSON.parse(readFileSync(file, 'utf8'));
const { expected = 0, unexpected = 0, flaky = 0, skipped = 0, duration = 0 } = report.stats ?? {};

const failed = [];
const flakyTests = [];
const knownDefects = [];
const walk = (suite, path) => {
  for (const spec of suite.specs ?? []) {
    for (const t of spec.tests ?? []) {
      const name = [...path, spec.title].filter(Boolean).join(' › ');
      if (t.status === 'unexpected') failed.push(`${name} (${spec.file}:${spec.line})`);
      if (t.status === 'expected' && t.expectedStatus === 'failed') knownDefects.push(name);
      if (t.status === 'flaky') flakyTests.push(`${name} (${spec.file}:${spec.line})`);
    }
  }
  for (const child of suite.suites ?? []) walk(child, [...path, child.title]);
};
for (const suite of report.suites ?? []) walk(suite, []);

const icon = unexpected > 0 ? '🔴' : flaky > 0 ? '🟡' : '🟢';
const lines = [
  `## ${icon} Playwright results`,
  '',
  '| Passed | Failed | Flaky | Skipped | Duration |',
  '| --- | --- | --- | --- | --- |',
  `| ${expected} | ${unexpected} | ${flaky} | ${skipped} | ${(duration / 1000).toFixed(1)} s |`,
  '',
];
if (failed.length) lines.push('### Failed', '', ...failed.map((f) => `- ${f}`), '');
if (flakyTests.length) {
  lines.push(
    '### Flaky (passed on retry; log in docs/FLAKY.md)',
    '',
    ...flakyTests.map((f) => `- ${f}`),
    '',
  );
}
if (knownDefects.length) {
  lines.push(
    '### Known defects (expected to fail, counted as passed; see docs/KNOWN_DEFECTS.md)',
    '',
    ...[...new Set(knownDefects)].map((d) => `- ${d}`),
    '',
  );
}
lines.push('Full report with traces: download the `playwright-report` artifact from this run.');
console.log(lines.join('\n'));
