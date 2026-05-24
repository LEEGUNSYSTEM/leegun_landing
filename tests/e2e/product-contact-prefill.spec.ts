import { test, expect } from '@playwright/test';

test.describe('product to contact prefill', () => {
  test('clicking product CTA carries model param', async ({ page }) => {
    await page.goto('/products/horizontal');
    await page.locator('.inline-cta__btn').first().click();
    await expect(page).toHaveURL(/\/contact\?model=HB-104/);

    const trigger = page.getByLabel(/관심 제품/);
    await expect(trigger).toContainText('HB-104');
  });

  test('direct /contact has empty product field', async ({ page }) => {
    await page.goto('/contact');
    const trigger = page.getByLabel(/관심 제품/);
    await expect(trigger).toContainText('관심 있는 제품');
  });
});
