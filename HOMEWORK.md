# Домашня робота: локатори

English version: [HOMEWORK.en.md](HOMEWORK.en.md)

Лекція: `playwright-locators.html`

У тестах уже є перевірки. Локатор оберіть самі: роль, підпис, текст, `alt`, `title` чи `data-testid`.

## Запуск

```powershell
npm install
npx playwright install chromium
npm test
```

Seed зелений. Решта тестів уже запущені й падають, доки стоїть `page.locator('TODO')`. Замініть його на свій локатор.

`npm test` спочатку ганяє автоперевірку: не можна лишати `TODO`, `test.fixme`, `first()`, `nth()`, `last()` і селектори на кшталт `nth-child`. Локатор має читатися через роль, підпис, текст, `alt`, `title` або `data-testid`.

Локальний файл відкривається так, як на лекції:

```ts
await page.goto(pathToFileURL(path.resolve('tasks.html')).href);
```

## Що здаєте

1. `tests/tasks.spec.ts`
2. `tests/greencity.spec.ts`
3. `homework/REPORT.md` або `homework/REPORT.en.md`

## Простий рівень: `tasks.html`

Відкрийте сторінку (`npm run tasks`) і виконайте тести в `tests/tasks.spec.ts`.

## Складніший рівень: GreenCity

[https://www.greencity.cx.ua/#/greenCity](https://www.greencity.cx.ua/#/greenCity)

Спочатку дослідіть сторінку, потім `tests/greencity.spec.ts` і `homework/REPORT.md`.

- У шапці має бути **En**.
- Не входьте в акаунт.
- Якщо локатор знаходить кілька елементів, уточніть його. `first()` не використовуйте.
