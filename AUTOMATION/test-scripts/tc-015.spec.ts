import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 015: Login with only password

test('TC-015: Login with only password shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('', 'secret_sauce');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
