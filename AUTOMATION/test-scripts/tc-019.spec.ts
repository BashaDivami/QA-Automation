import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';

// Test Case 019: Check cart badge count

test('TC-019: Cart badge count updates', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  await inventoryPage.removeItemFromCart('sauce-labs-backpack');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
