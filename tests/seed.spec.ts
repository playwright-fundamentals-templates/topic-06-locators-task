import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const tasksUrl = pathToFileURL(path.resolve('tasks.html')).href;

test.beforeEach(async ({ page }) => {
  await page.goto(tasksUrl);
});

test('page has three tasks', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveCount(3);
});
