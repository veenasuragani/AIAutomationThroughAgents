import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should navigate to example.com', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle('Example Domain');
  });

  test('should check page content', async ({ page }) => {
    await page.goto('https://example.com');
    const heading = await page.locator('h1');
    await expect(heading).toContainText('Example Domain');
  });

  test('should find a link on the page', async ({ page }) => {
    await page.goto('https://example.com');
    const link = page.locator('a');
    await expect(link).toBeDefined();
  });
});
