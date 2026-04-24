import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

// Test Case 005: Checkout with missing information

test('TC-005: Checkout with missing information shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.enterInformation('', '', '');
  await checkoutPage.continue();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
