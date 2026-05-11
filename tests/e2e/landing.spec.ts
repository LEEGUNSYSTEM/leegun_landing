import { test, expect } from '@playwright/test';

test.describe('Leegun landing page', () => {
  test('renders all main sections', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('완벽하게 밀봉');
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#products')).toBeVisible();
    await expect(page.locator('#features')).toBeVisible();
    await expect(page.locator('#applications')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
  });

  test('form submission shows validation errors then success', async ({ page }) => {
    await page.route('**/api/inquiry', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto('/#contact');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('.field-error').first()).not.toBeEmpty();

    await page.locator('#company').fill('디파트');
    await page.locator('#contactName').fill('김민규');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#message').fill('수평형 표준 모델 견적 문의드립니다.');
    await page.locator('#privacy').check();
    await page.locator('button[type="submit"]').click();

    await expect(page.locator('#form-success')).toBeVisible({ timeout: 10_000 });
  });

  test('product tabs switch content', async ({ page }) => {
    await page.goto('/#products');
    await page.getByRole('button', { name: /수직형/ }).click();
    await expect(
      page.getByRole('heading', { name: 'HB-104V', exact: true })
    ).toBeVisible();
    await page.getByRole('button', { name: /중량물용/ }).click();
    await expect(
      page.getByRole('heading', { name: 'HB-10420K', exact: true })
    ).toBeVisible();
  });
});
