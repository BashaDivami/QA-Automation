import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { OrderCompletePage } from '../pages/orderCompletePage';

// Test Case 017: Complete order with multiple items

test('TC-017: Complete order with multiple items', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const orderCompletePage = new OrderCompletePage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.enterInformation('Jane', 'Smith', '54321');
  await checkoutPage.continue();
  await checkoutPage.finish();
  await orderCompletePage.backHome();
  expect(page.url()).toContain('/inventory.html');
});
