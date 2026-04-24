import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 008: Error user login

test('TC-008: Error user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('error_user', 'secret_sauce');
  // error_user does not show error, expect successful login
  await expect(page).toHaveURL(/.*inventory\.html/);
});
