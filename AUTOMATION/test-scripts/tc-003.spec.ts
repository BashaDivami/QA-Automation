import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';

// Test Case 003: Remove item from cart

test('TC-003: Remove item from cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await cartPage.removeItem('sauce-labs-backpack');
  await expect(page.locator('.cart_item')).toHaveCount(0);
});
