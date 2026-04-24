import { Page } from '@playwright/test';

export class OrderCompletePage {
  private backHomeButton = '[data-test="back-to-products"]';

  constructor(private page: Page) {}

  async backHome() {
    await this.page.click(this.backHomeButton);
  }
}
