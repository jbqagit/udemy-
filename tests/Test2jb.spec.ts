import { test, expect } from '@playwright/test';

test('Flow 2 -> Click', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com//');

  await page.getByRole('link', { name: 'Click', exact: true }).click();

    const heading = page.locator('h3');

  await expect(heading).toHaveText('Click');
  
  await page.getByRole('button', { name: 'Button That Ignores DOM Click' }).click();

  const button = page.getByRole('button', { name: 'Submit' });


});

//test('take screenshot', async ({ page }) => {
  //await page.goto('https://playwright.dev/community/mcp-videos')

  //await page.screenshot({ path: 'screenshot.png', fullPage: true });
//}); 