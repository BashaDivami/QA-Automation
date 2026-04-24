import { Page } from '@playwright/test';

export class ProductDetailsPage {
  private backButton = '[data-test="back-to-products"]';

  constructor(private page: Page, private product: string) {}

  addToCartButton() {
    return `[data-test="add-to-cart-${this.product}"]`;
  }

  removeButton() {
    return `[data-test="remove-${this.product}"]`;
  }

  async addToCart() {
    const addBtn = this.page.locator(this.addToCartButton());
    if (await addBtn.isVisible()) {
      await addBtn.click();
    }
  }

  async removeFromCart() {
    const removeBtn = this.page.locator(this.removeButton());
    if (await removeBtn.isVisible()) {
      await removeBtn.click();
    }
  }

  async backToProducts() {
    await this.page.click(this.backButton);
  }
}
