import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';

// Test Case 020: Verify product details navigation

test('TC-020: Product details navigation', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await page.click('.inventory_item_name');
  expect(page.url()).toContain('/inventory-item.html');
});
