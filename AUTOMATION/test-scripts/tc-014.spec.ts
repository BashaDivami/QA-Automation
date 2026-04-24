import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 014: Login with only username

test('TC-014: Login with only username shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', '');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
