import { test, expect } from '@playwright/test';

test.describe('landing page', () => {
  test('shows hero and contact only', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /완벽하게 밀봉/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /현장 사양과 함께/ })).toBeVisible();
  });

  test('nav has 5 top-level tabs', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('#main-nav');
    await expect(nav.getByRole('link', { name: '기업 소개' })).toBeVisible();
    await expect(nav.getByRole('link', { name: '제품 안내' })).toBeVisible();
    await expect(nav.getByRole('link', { name: '핵심 기술' })).toBeVisible();
    await expect(nav.getByRole('link', { name: '적용 분야' })).toBeVisible();
    await expect(nav.getByRole('link', { name: '견적 문의' })).toBeVisible();
  });

  test('hero CTAs link to products and contact', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: '제품 라인업' }).click();
    await expect(page).toHaveURL(/\/products\/horizontal$/);

    await page.goto('/');
    await page.locator('.hero-actions').getByRole('link', { name: '견적 문의' }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });
});
