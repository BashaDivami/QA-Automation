import { Page, Locator } from '@playwright/test';

export class TextElement {
  private locator: Locator;
  constructor(page: Page, selector: string) {
    this.locator = page.locator(selector);
  }
  async type(text: string) {
    await this.locator.fill(text);
  }
  async getText() {
    return await this.locator.textContent();
  }
  async clear() {
    await this.locator.fill('');
  }
}
