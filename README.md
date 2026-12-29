> 🇷🇴 Versiunea în română: https://github.com/gdatcu/qualiadept-s10-navigare-actiuni

# QualiAdept QA Automation Bootcamp – Session 10: Navigation and Basic Actions (English edition)

Session 10 project (Module 4 – Playwright Fundamentals): the first E2E tests **written by hand**,
the basic actions (`goto`, `fill`, `clear`, `press`, `click`, `check`, `uncheck`, `selectOption`)
and debugging with the **Playwright Inspector**.

Application under test: **Task Tracker v1.1**, published at <https://tasktracker.qualiadept.eu>
(priority select and completion checkbox). An identical local copy is in `task-tracker/`.
The application UI is in Romanian, so the tests assert Romanian texts such as `Salvează` and `Ridicată`.

## Quick start

```bash
git clone https://github.com/gdatcu/qualiadept-s10-navigare-actiuni-en.git
cd qualiadept-s10-navigare-actiuni-en
npm install
npx playwright install
npm test
```

The Romanian version of the same code (comments and test titles in Romanian) is at
https://github.com/gdatcu/qualiadept-s10-navigare-actiuni. Both versions behave identically.

Requirements: Node.js 22, 24 or 26 and `@playwright/test` 1.65 (from `package.json`).

## What it contains

| Folder / file | Content |
|---|---|
| `tests/s10/` | The examples and solutions from chapters 1–7 of the material |
| `tests/task-tracker/` | Suite A – Task Tracker v1.1, on Chromium, Firefox and WebKit |
| `tests/todomvc/` | Suite B – TodoMVC (public practice application) |
| `tests/saucedemo/` | Suite C – SauceDemo (public practice application) |
| `tests/debug-lab/` | Tests for the Inspector, **with intentional mistakes** (run on demand only) |
| `tests/tema/` | The homework starter (Module 10 on certify.qualiadept.eu) |
| `scripts/check-hygiene.mjs` | Inspector Hygiene Policy: no `page.pause()`, hard waits, `force`, absolute URLs |
| `task-tracker/` | Local copy of the v1.1 application (`BASE_URL=http://localhost:3000`) |

> The homework starter in `tests/tema/` is identical to the one on certify.qualiadept.eu (its comments are in Romanian).

## Scripts

| Command | What it does |
|---|---|
| `npm test` | The default projects (Suite A × 3 browsers, the examples, TodoMVC, SauceDemo) |
| `npm run test:tracker` | Suite A only |
| `npm run test:exemple` | The examples from the material only |
| `npm run test:todomvc` / `npm run test:saucedemo` | The public suites |
| `npm run debug:lab` | The Inspector tests, with `--debug` |
| `npm run test:tema` | The homework starter (after you have solved the TODOs) |
| `npm run check:hygiene` | Checks the clean-code rules in `tests/` |
| `npm run report` | Opens the HTML report |

The `debug-lab` and `tema` projects have `default: false` (Playwright 1.64+): they do not run with `npm test`.

## Local variant

```bash
# PowerShell
$env:BASE_URL="http://localhost:3000"; npx playwright test --project=task-tracker-chromium
# bash
BASE_URL=http://localhost:3000 npx playwright test --project=task-tracker-chromium
```

The config starts `npx serve task-tracker -l 3000` automatically when `BASE_URL` contains `localhost`.

## Note

TodoMVC (<https://demo.playwright.dev/todomvc/>) and SauceDemo (<https://www.saucedemo.com>) are
maintained by other teams and can change without notice. The tests on them are for practice only
and are not part of the team's CI.

The homework solution is not published here: the homework is submitted on <https://certify.qualiadept.eu>.

---
© QualiAdept – course material for the bootcamp students.
