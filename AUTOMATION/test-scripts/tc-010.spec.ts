import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 010: Problem user login

test('TC-010: Problem user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');
  expect(page.url()).toContain('/inventory.html');
});
