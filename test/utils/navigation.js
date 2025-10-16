// navigation.js
import { expect } from '@playwright/test';

/**
 * Launches the Spree Commerce demo site.
 * @param {import('@playwright/test').Page} page - Playwright page object
 */
async function launchSpreeCommerce(page) {
  console.log('🌐 Navigating to Spree Commerce demo site...');
  await page.goto('https://demo.spreecommerce.org/');
  console.log('✅ Site loaded: https://demo.spreecommerce.org/');
}

/**
 * Clicks the "Sale" tab and verifies the "On Sale" heading.
 * @param {import('@playwright/test').Page} page - Playwright page object
 */
async function selectSaleTab(page) {
  console.log('🛍️ Clicking on the "Sale" tab...');
  await page.locator('#block-37890').getByRole('link', { name: 'Sale' }).click();
  console.log('🔍 Verifying "On Sale" heading is visible...');
  await expect(page.locator('h1.self-stretch')).toHaveText('On Sale');
  console.log('✅ "On Sale" heading verified.');
}

export { launchSpreeCommerce, selectSaleTab };