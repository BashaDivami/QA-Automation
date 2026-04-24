import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ProductDetailsPage } from '../pages/productDetailsPage';

// Test Case 022: Remove from cart from product details page

test('TC-022: Remove from cart from product details page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const product = 'sauce-labs-backpack';
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await page.click('.inventory_item_name');
  const productDetailsPage = new ProductDetailsPage(page, product);
  await productDetailsPage.addToCart();
  await productDetailsPage.removeFromCart();
  // Wait for remove button to disappear and add-to-cart button to appear
  await page.waitForSelector(`[data-test="remove-${product}"]`, { state: 'detached' });
  await page.waitForSelector(`[data-test="add-to-cart-${product}"]`, { state: 'attached' });
  await productDetailsPage.backToProducts();
  await expect(page).toHaveURL(/.*inventory\.html/);
});
