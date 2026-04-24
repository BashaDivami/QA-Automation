import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 013: Login with empty credentials

test('TC-013: Login with empty credentials shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('', '');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
