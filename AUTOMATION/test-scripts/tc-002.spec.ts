import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 002: Locked out user cannot login

test('TC-002: Locked out user cannot login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
