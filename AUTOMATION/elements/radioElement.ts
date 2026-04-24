import { Page, Locator } from '@playwright/test';

export class RadioElement {
  private locator: Locator;
  constructor(page: Page, selector: string) {
    this.locator = page.locator(selector);
  }
  async select() {
    await this.locator.check();
  }
  async isSelected() {
    return await this.locator.isChecked();
  }
}
