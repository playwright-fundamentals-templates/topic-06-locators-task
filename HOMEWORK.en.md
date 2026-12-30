# Homework: locators

Ukrainian version: [HOMEWORK.md](HOMEWORK.md)

Lecture: `playwright-locators.html`

The tests already contain the assertions. Choose the locator yourself: role, label, text, `alt`, `title`, or `data-testid`.

## Run

```powershell
npm install
npx playwright install chromium
npm test
```

The seed test is green. The other tests already run and fail while `page.locator('TODO')` is still there. Replace it with your own locator.

`npm test` runs an automatic check first: you cannot leave `TODO`, `test.fixme`, `first()`, `nth()`, `last()`, or selectors such as `nth-child`. The locator must read through role, label, text, `alt`, `title`, or `data-testid`.

Open the local file the same way as in the lecture:

```ts
await page.goto(pathToFileURL(path.resolve('tasks.html')).href);
```

## What to submit

1. `tests/tasks.spec.ts`
2. `tests/greencity.spec.ts`
3. `homework/REPORT.md` or `homework/REPORT.en.md`

## Simple level: `tasks.html`

Open the page (`npm run tasks`) and complete the tests in `tests/tasks.spec.ts`.

## Harder level: GreenCity

[https://www.greencity.cx.ua/#/greenCity](https://www.greencity.cx.ua/#/greenCity)

Explore the page first, then complete `tests/greencity.spec.ts` and `homework/REPORT.md`.

- The header must show **En**.
- Do not sign in.
- If a locator finds several elements, narrow it. Do not use `first()`.
