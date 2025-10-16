// auth.js
import { expect } from '@playwright/test';

/**
 * Logs in a user to the Spree Commerce demo site.
 * @param {import('@playwright/test').Page} page - Playwright page object
 * @param {Object} credentials - User credentials
 * @param {string} credentials.email - User email
 * @param {string} credentials.password - User password
 */
async function loginToSpree(page, { email, password }) {
  console.log('🔐 Starting login process...');

  // Click the login button (assumed to be the third button on the page)
  await page.getByRole('button').nth(2).click();
  console.log('➡️ Clicked login button');

  // Fill in email and password fields
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  console.log(`✍️ Filled in credentials for: ${email}`);

  // Submit the login form
  await page.click('input:has-text("Login")');
  console.log('✅ Submitted login form');

  // Capture screenshot after login attempt
  await page.screenshot({ path: 'Login.png' });
  console.log('📸 Screenshot saved: Login.png');
}

export { loginToSpree };
    