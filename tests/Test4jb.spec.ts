import { test, expect } from '@playwright/test';

test('Flow 3 -> Click', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com//');

  await page.getByRole('link', { name: 'Animated Button', exact: true }).click();

    const heading = page.locator('h3');

  await expect(heading).toHaveText('Animated Button');
  
  await page.getByRole('button', { name: 'Start Animation' }).click();

  await page.getByRole('button', { name: 'Moving Target' }).click();

});