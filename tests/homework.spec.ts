import { execFileSync } from 'node:child_process';
import { test } from '@playwright/test';

test('homework locators follow the assignment', () => {
  execFileSync(process.execPath, ['scripts/check-homework.mjs'], {
    stdio: 'inherit',
  });
});
