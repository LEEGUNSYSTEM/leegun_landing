import { test, expect } from '@playwright/test';

test.describe('nav dropdown', () => {
  test('hovering 기업 소개 reveals sub-items', async ({ page }) => {
    await page.goto('/');
    await page.locator('#main-nav').getByRole('link', { name: '기업 소개' }).hover();
    await expect(page.getByRole('menuitem', { name: '회사 소개' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '주요 실적' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '오시는 길' })).toBeVisible();
  });

  test('hovering 제품 안내 reveals 5 sub-items', async ({ page }) => {
    await page.goto('/');
    await page.locator('#main-nav').getByRole('link', { name: '제품 안내' }).hover();
    await expect(page.getByRole('menuitem', { name: '밴드실러 (수평형)' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '밴드실러 (수직형)' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '밴드실러 (중포장형)' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '진공 포장' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '기타' })).toBeVisible();
  });

  test('clicking dropdown item navigates to route', async ({ page }) => {
    await page.goto('/');
    await page.locator('#main-nav').getByRole('link', { name: '제품 안내' }).hover();
    await page.getByRole('menuitem', { name: '진공 포장' }).click();
    await expect(page).toHaveURL(/\/products\/vacuum$/);
    await expect(page.getByRole('heading', { name: /진공 포장기/ })).toBeVisible();
  });
});
