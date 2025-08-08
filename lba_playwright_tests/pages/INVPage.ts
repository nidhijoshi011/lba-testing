import { Page, expect } from '@playwright/test';

export class INVPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async verifyLoaded() {
    await expect(this.page.locator('text=Welcome to ACT')).toBeVisible();
  }

  async performAction() {
    await this.page.locator('#search-box').fill('example');
    await this.page.locator('text=Submit').click();
  }
}