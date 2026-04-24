import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';

// Test Case 018: Add and remove all items from inventory

test('TC-018: Add and remove all items from inventory', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  const items = [
    'sauce-labs-backpack',
    'sauce-labs-bike-light',
    'sauce-labs-bolt-t-shirt',
    'sauce-labs-fleece-jacket',
    'sauce-labs-onesie',
    'test.allthethings()-t-shirt-(red)'
  ];

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  for (const item of items) {
    await inventoryPage.addItemToCart(item);
  }
  for (const item of items) {
    await inventoryPage.removeItemFromCart(item);
  }
  for (const item of items) {
    await expect(page.locator(`[data-test="add-to-cart-${item}"]`)).toBeVisible();
  }
});
