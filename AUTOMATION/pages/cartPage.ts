import { Page } from '@playwright/test';
import { HeaderComponent } from '../components/headerComponent';

export class CartPage {
  private header: HeaderComponent;
  private checkoutButton = '[data-test="checkout"]';
  private continueShoppingButton = '[data-test="continue-shopping"]';
  private removeButton = (item: string) => `[data-test="remove-${item}"]`;

  constructor(private page: Page) {
    this.header = new HeaderComponent(page);
  }

  async removeItem(item: string) {
    await this.page.click(this.removeButton(item));
  }

  async checkout() {
    await this.page.click(this.checkoutButton);
  }

  async continueShopping() {
    await this.page.click(this.continueShoppingButton);
  }
}
