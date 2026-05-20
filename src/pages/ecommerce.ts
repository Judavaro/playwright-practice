import { Page, Locator, expect } from '@playwright/test';

export class Ecommerce {

  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly homePageURL: string = 'https://demo.nopcommerce.com/';
  readonly productURL: string = 'https://demo.nopcommerce.com/apple-macbook-pro';
  readonly productDescriptionLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' }).nth(1);
    this.productDescriptionLabel = page.getByText('A groundbreaking Retina');
  }

  async goto() {
    await this.page.goto(this.homePageURL);
    await this.page.waitForURL(this.homePageURL);
  }

  async addProductToTheCart() {
    await this.addToCartButton.click();
    await expect(this.page.getByRole('heading', { name: 'Apple MacBook Pro' })).toBeVisible();

  }

  async verifyProductAddedToTheCart() {
    await expect(this.productDescriptionLabel).toBeVisible();
  }
}