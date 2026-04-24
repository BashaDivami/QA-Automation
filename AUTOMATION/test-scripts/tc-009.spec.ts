import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

// Test Case 009: Visual user login

test('TC-009: Visual user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('visual_user', 'secret_sauce');
  expect(page.url()).toContain('/inventory.html');
});
