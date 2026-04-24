// Common utility functions for Playwright tests
import { Page } from '@playwright/test';

export async function login(page: Page, username: string, password: string) {
  await page.goto(process.env.BASE_URL || 'https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', username);
  await page.fill('[data-test="password"]', password);
  await page.click('[data-test="login-button"]');
}

export async function logout(page: Page) {
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
}

// Add more reusable functions as needed
