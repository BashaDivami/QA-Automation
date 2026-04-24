import { Page } from '@playwright/test';
import { HeaderComponent } from '../components/headerComponent';

export class InventoryPage {
  private header: HeaderComponent;
  private addToCartButton = (item: string) => `[data-test="add-to-cart-${item}"]`;
  private removeButton = (item: string) => `[data-test="remove-${item}"]`;

  constructor(private page: Page) {
    this.header = new HeaderComponent(page);
  }

  async addItemToCart(item: string) {
    await this.page.click(this.addToCartButton(item));
  }

  async removeItemFromCart(item: string) {
    await this.page.click(this.removeButton(item));
  }

  async goToCart() {
    await this.header.goToCart();
  }
}
