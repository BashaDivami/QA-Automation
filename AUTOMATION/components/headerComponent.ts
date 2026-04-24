import { Page } from '@playwright/test';

export class HeaderComponent {
  constructor(private page: Page) {}

  async openMenu() {
    await this.page.click('#react-burger-menu-btn');
  }

  async logout() {
    await this.openMenu();
    await this.page.click('#logout_sidebar_link');
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }
}
