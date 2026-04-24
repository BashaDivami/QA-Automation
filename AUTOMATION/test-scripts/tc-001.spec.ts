import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { OrderCompletePage } from '../pages/orderCompletePage';
import { BASE_URL } from '../utils/env';

// Test Case 001: Standard user login and complete order flow

test('TC-001: Standard user can login, add item to cart, checkout, and complete order', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const orderCompletePage = new OrderCompletePage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.enterInformation('John', 'Doe', '12345');
  await checkoutPage.continue();
  await checkoutPage.finish();
  await orderCompletePage.backHome();
  expect(page.url()).toContain('/inventory.html');
});
