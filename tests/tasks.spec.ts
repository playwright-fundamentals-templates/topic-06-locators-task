import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const tasksUrl = pathToFileURL(path.resolve('tasks.html')).href;

test.beforeEach(async ({ page }) => {
  await page.goto(tasksUrl);
});

// Choose the locator yourself: role, label, text, alt, title, test id.

test('logo is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('page heading is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('search field is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('email field is visible', async ({ page }) => {
  await expect(page.locator('TODO')).toBeVisible();
});

test('open tasks counter starts at 2', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveText('2');
});

test('remaining starts at Remaining: 2', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveText('Remaining: 2');
});

test('Done is one button, done matches more', async ({ page }) => {
  const partial = page.locator('TODO');
  const exact = page.locator('TODO');

  expect(await partial.count()).toBeGreaterThan(await exact.count());
  await expect(exact).toHaveCount(1);
});

test('marks Read chapter done', async ({ page }) => {
  await page.locator('TODO').click();

  await expect(page.locator('TODO')).toHaveText('1');
  await expect(page.locator('TODO')).toHaveText('Remaining: 1');
});

test('two cards are open, one button is disabled', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveCount(2);
  await expect(page.locator('TODO')).toHaveCount(1);
});

test('task titles are in order', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveText([
    'Write essay',
    'Read chapter',
    'Submit homework',
  ]);
});

test('Thank you appears after Subscribe', async ({ page }) => {
  await expect(page.locator('TODO')).toBeHidden();

  await page.locator('TODO').click();
  await expect(page.locator('TODO')).toBeVisible();
});

test('Archive link is in the menu', async ({ page }) => {
  await expect(page.locator('TODO')).toHaveAttribute('href', '#archive');
});
