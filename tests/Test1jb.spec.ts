import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');
});

test('Flow 1 -> DynamicID + Text Input', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com//');

  await page.getByRole('link', { name: 'Dynamic ID', exact: true }).click();

    const heading = page.locator('h3');

  await expect(heading).toHaveText('Dynamic ID');
  
  await page.getByRole('link', { name: 'Home', exact: true }).click();

  await page.getByRole('link', { name: 'Text Input' }).click();

    const heading2 = page.locator('h3');

  await expect(heading).toHaveText('Text Input');

  await page.getByRole('textbox', { name: 'Set New Button Name' }).click();

  await page.getByRole('textbox', { name: 'Set New Button Name' }).fill('Playwright Test');

  await page.getByRole('button', { name: 'Button That Should Change it\'' }).click();

    const button = page.getByRole('button', { name: 'Playwright Test' });
  
  await expect(button).toBeVisible();


});

//test('take screenshot', async ({ page }) => {
  //await page.goto('https://playwright.dev/community/mcp-videos')

  //await page.screenshot({ path: 'screenshot.png', fullPage: true });
//}); 