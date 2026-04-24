import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 016: Performance glitch user login

test('TC-016: Performance glitch user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('performance_glitch_user', 'secret_sauce');
  expect(page.url()).toContain('/inventory.html');
});
