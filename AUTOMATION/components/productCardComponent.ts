import { Page } from '@playwright/test';

export class ProductCardComponent {
  constructor(private page: Page, private item: string) {}

  get addToCartButton() {
    return this.page.locator(`[data-test="add-to-cart-${this.item}"]`);
  }

  get removeButton() {
    return this.page.locator(`[data-test="remove-${this.item}"]`);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async removeFromCart() {
    await this.removeButton.click();
  }
}
