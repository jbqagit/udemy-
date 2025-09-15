import { test, expect } from '@playwright/test';

test('Flow 3 -> Click', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com//');

  await page.getByRole('link', { name: 'Disabled Input', exact: true }).click();

    const heading = page.locator('h3');

  await expect(heading).toHaveText('Disabled Input');
  
  await page.getByRole('button', { name: 'Enable Edit Field with 5 seconds delay' }).click();

  await expect(page.locator('#opstatus')).toHaveText('Input Enabled...', { timeout: 10000 });

  await page.getByRole('textbox', { name: 'Edit Field' }).click();

  await page.getByRole('textbox', { name: 'Edit Field' }).fill('Playwright Test passed');

});