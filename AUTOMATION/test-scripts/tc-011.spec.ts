import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';

// Test Case 011: Add multiple items to cart

test('TC-011: Add multiple items to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
  await inventoryPage.goToCart();
  await expect(page.locator('.cart_item')).toHaveCount(3);
});
