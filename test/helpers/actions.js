// actions.js
import { expect } from '@playwright/test';

/**
 * Clicks on a product by its visible name.
 */
async function clickItemByName(page, itemName) {
  console.log(`🖱️ Clicking item: ${itemName}`);
  await page.getByRole('link', { name: itemName }).click();
}

/**
 * Clicks the "Add To Cart" button after verifying it's visible.
 */
async function addToCart(page) {
  const addToCartButton = page.getByRole('button', { name: 'Add To Cart' });
  console.log('🛒 Verifying and clicking "Add To Cart"...');
  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();
}

/**
 * Verifies the product name, price, and quantity in the cart.
 */
async function verifyItemDetails(page, { name, price, quantity }) {
  console.log(`🔍 Verifying item: ${name}, Price: ${price}, Quantity: ${quantity}`);

  // Verify item name is visible
  const productLink = page.getByRole('link', { name });
  await expect(productLink).toBeVisible();

  // Verify price using relative XPath from product link
  const priceLocator = productLink.locator('xpath=../following-sibling::div//span[@class="text-danger"]');
  await expect(priceLocator).toHaveText(price);

  // Verify quantity field is visible and has expected value
  const quantityInput = page.locator('#line_item_quantity');
  await expect(quantityInput).toBeVisible();
  await expect(quantityInput).toHaveValue(quantity);

  // Screenshot for visual confirmation
  await page.screenshot({ path: 'Product Add to Cart.png' });
  console.log('📸 Screenshot saved: Product Add to Cart.png');
}

/**
 * Clicks the "Checkout" button.
 */
async function clickCheckoutButton(page) {
  console.log('🧾 Clicking "Checkout"...');
  await page.getByRole('link', { name: 'Checkout' }).click();
}

/**
 * Fills out the shipping address form.
 */
async function fillShippingAddress(page, address) {
  console.log('📦 Filling shipping address...');
  await page.locator('#order_ship_address_attributes_country_id').selectOption({ label: address.country });
  await page.locator('#order_ship_address_attributes_firstname').fill(address.firstname);
  await page.locator('#order_ship_address_attributes_lastname').fill(address.lastname);
  await page.locator('#order_ship_address_attributes_address1').fill(address.address1);
  await page.locator('#order_ship_address_attributes_city').fill(address.city);
  await page.locator('#order_ship_address_attributes_zipcode').fill(address.zipcode);
}

/**
 * Clicks the "Save and Continue" button.
 */
async function clickSaveAndContinue(page) {
  console.log('➡️ Clicking "Save and Continue"...');
  await page.getByRole('button', { name: 'Save and Continue' }).click();
}

/**
 * Selects a delivery method by its label (e.g., "Standard").
 */
async function selectDeliveryMethod(page, methodLabel) {
  console.log(`🚚 Selecting delivery method: ${methodLabel}`);
  await page.getByLabel(methodLabel).check();
}

/**
 * Clicks the checkbox to use the shipping address as the billing address.
 */
async function useShippingAsBilling(page) {
  console.log('📋 Using shipping address as billing address...');
  await page.locator('label[for="order_use_shipping"]').click();
}

/**
 * Fills in credit card details or uses an existing card if available.
 */
async function fillCreditCardDetails(page, card = {
  number: '4242 4242 4242 4242',
  expiry: '12/26',
  cvc: '123',
  iframeName: '__privateStripeFrame8306',
}) {
  const existingCardCheckbox = page.locator('#order_existing_card_');

  if (await existingCardCheckbox.count() > 0) {
    console.log('💳 Using existing card...');
    await page.getByRole('button', { name: 'Pay now' }).click();
  } else {
    console.log('💳 Adding new card...');
    await existingCardCheckbox.check();

    const frame = page.frameLocator(`iframe[name="${card.iframeName}"]`);
    const cardInput = frame.locator('#Field-numberInput');

    await expect(cardInput).toBeVisible({ timeout: 30000 });

    await cardInput.fill(card.number);
    await cardInput.fill(card.expiry);
    await cardInput.fill(card.cvc);

    await page.screenshot({ path: 'Payment.png' });
    console.log('📸 Screenshot saved: Payment.png');

    await page.getByRole('button', { name: 'Pay now' }).click();
    console.log('✅ Payment submitted with new card.');
  }
}

/**
 * Verifies the order confirmation message and logs the order number.
 */
async function verifyOrderConfirmation(page) {
  console.log('📨 Verifying order confirmation...');

  // Verify confirmation message
  await expect(page.locator('h4')).toHaveText(/Thanks .* for your order!/);

  // Extract order number
  const orderNumber = await page.locator('p.text-sm strong').textContent();

  // Screenshot for record
  await page.screenshot({ path: 'Confirmation.png' });
  console.log('📸 Screenshot saved: Confirmation.png');

  // Log order number
  console.log('✅ Order Number:', orderNumber);

  return orderNumber;
}

export {
  clickItemByName,
  addToCart,
  verifyItemDetails,
  clickCheckoutButton,
  fillShippingAddress,
  clickSaveAndContinue,
  selectDeliveryMethod,
  useShippingAsBilling,
  fillCreditCardDetails,
  verifyOrderConfirmation
};