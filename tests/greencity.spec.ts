import { test, expect, type Page } from '@playwright/test';

const homeUrl = 'https://www.greencity.cx.ua/#/greenCity';

async function ensureEnglish(page: Page) {
  const header = page.getByRole('banner', { name: 'Welcome to header' });
  const english = header.getByText('En', { exact: true });

  if (await english.isVisible()) {
    return;
  }

  await header.getByRole('option', { name: 'english' }).click();
  await header.getByRole('menuitem', { name: 'En' }).click();
  await expect(english).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.goto(homeUrl);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await ensureEnglish(page);
});

// Choose the locator yourself. If several elements match, narrow the search.

test('main heading is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('there are three habit buttons', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveCount(3);
});

test('Eco news in the header', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveAttribute('href', '#/greenCity/news');
});

test('habit button in the bags card opens sign-in', async ({ page }) => {
  await page.locator('TODO').click();
  await expect(page.locator('TODO')).toBeVisible();
});

test('newsletter field is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('QR code is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('Read all news opens the news page', async ({ page }) => {
  await page.locator('TODO').click();
  await expect(page).toHaveURL(/\/news/);
});

test('language switcher shows English', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});
