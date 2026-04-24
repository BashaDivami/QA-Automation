import { Page } from '@playwright/test';
import { TextElement } from '../elements/textElement';

export class LoginPage {
  private usernameInput: TextElement;
  private passwordInput: TextElement;
  private loginButton: string = '[data-test="login-button"]';

  constructor(private page: Page) {
    this.usernameInput = new TextElement(page, '[data-test="username"]');
    this.passwordInput = new TextElement(page, '[data-test="password"]');
  }

  async goto() {
    await this.page.goto(process.env.BASE_URL || 'https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.type(username);
    await this.passwordInput.type(password);
    await this.page.click(this.loginButton);
  }
}
