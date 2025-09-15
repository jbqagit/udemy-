import { test, expect } from '@playwright/test';

test('Flow 5 -> Progress Bar', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');

  await page.getByRole('link', { name: 'Progress Bar' }).click();

  const heading = page.locator('h3');
  await expect(heading).toHaveText('Progress Bar');

  await page.getByRole('button', { name: 'Start' }).click();

  const progress = page.locator('#progressBar');

  const progressHandle = await progress.elementHandle();

  await page.waitForFunction(
    (el) => el && el.textContent?.includes('75%'),
    progressHandle,
    { timeout: 30000 }
  );

  await page.getByRole('button', { name: 'Stop' }).click();

  await expect(progress).toHaveText('75%');
});

