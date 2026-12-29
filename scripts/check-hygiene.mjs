// Inspector Hygiene Policy: checks the test files before a commit or a Submit.
// Usage: node scripts/check-hygiene.mjs [files or folders...]  (default: tests/)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const RULES = [
  { regex: /\bpage\.pause\s*\(/, message: 'forgotten debug pause' },
  { regex: /\bwaitForTimeout\s*\(/, message: 'hard wait' },
  { regex: /\bforce\s*:\s*true\b/, message: 'forced action' },
  { regex: /\.goto\(\s*['"`]https?:\/\//, message: 'absolute address in goto()' },
  { regex: /expect\(\s*await\b/, message: 'assertion that does not retry' },
];
// Folders with intentional mistakes (the debugging lab, the homework starter)
const IGNORED_BY_DEFAULT = ['debug-lab', 'tema'];

const collect = (path, explicit) => {
  if (statSync(path).isFile()) return /\.(spec|test)\.ts$/.test(path) || explicit ? [path] : [];
  return readdirSync(path)
    .filter((name) => explicit || !IGNORED_BY_DEFAULT.includes(name))
    .flatMap((name) => collect(join(path, name), false));
};

const args = process.argv.slice(2);
const files = (args.length ? args : ['tests'])
  .flatMap((path) => collect(path, args.length > 0));

let problems = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    for (const { regex, message } of RULES) {
      if (regex.test(line)) {
        problems++;
        console.log(`❌ ${file}:${i + 1}  ${message}  →  ${line.trim()}`);
      }
    }
  });
}
console.log(problems ? `\n${problems} problem(s) found.` : `✅ ${files.length} file(s) checked, no problems.`);
process.exit(problems ? 1 : 0);
