//actions.js
import { expect } from '@playwright/test';

async function clickItemByName(page, itemName) {
  await page.getByRole('link', { name: itemName }).click();
}

async function addToCart(page) {
  const addToCartButton = page.getByRole('button', { name: 'Add To Cart' });

  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();
}

async function verifyItemDetails(page, { name, price, quantity }) {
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

  // Optional: screenshot for visual confirmation
  await page.screenshot({ path: 'Product Add to Cart.png' });
}

async function clickCheckoutButton(page) {
  await page.getByRole('link', { name: 'Checkout' }).click();
}

async function fillShippingAddress(page, address) {
  await page.locator('#order_ship_address_attributes_country_id').selectOption({ label: address.country });
  await page.locator('#order_ship_address_attributes_firstname').fill(address.firstname);
  await page.locator('#order_ship_address_attributes_lastname').fill(address.lastname);
  await page.locator('#order_ship_address_attributes_address1').fill(address.address1);
  await page.locator('#order_ship_address_attributes_city').fill(address.city);
  await page.locator('#order_ship_address_attributes_zipcode').fill(address.zipcode);
}

async function clickSaveAndContinue(page) {
  await page.getByRole('button', { name: 'Save and Continue' }).click();
}

async function selectDeliveryMethod(page, methodLabel) {
  await page.getByLabel(methodLabel).check();
}

async function useShippingAsBilling(page) {
  await page.locator('label[for="order_use_shipping"]').click();
}

async function fillCreditCardDetails(page, card = {
    number: '4242 4242 4242 4242',
    expiry: '12/26',
    cvc: '123',
    iframeName: '__privateStripeFrame8306',
    }) {
    const existingCardCheckbox = page.locator('#order_existing_card_');

  if (await existingCardCheckbox.count() > 0) {
    // Existing card available — proceed with payment
    await page.getByRole('button', { name: 'Pay now' }).click();
  } else {
    // Add a new card
    await existingCardCheckbox.check();

    const frame = page.frameLocator(`iframe[name="${card.iframeName}"]`);
    const cardInput = frame.locator('#Field-numberInput');

    await expect(cardInput).toBeVisible({ timeout: 30000 });

    await cardInput.fill(card.number);
    await cardInput.fill(card.expiry);
    await cardInput.fill(card.cvc);

    await page.screenshot({ path: 'Payment.png' });
    await page.getByRole('button', { name: 'Pay now' }).click();

    console.log('New card was added and payment initiated.');
  }
}


async function verifyOrderConfirmation(page) {
  // Verify confirmation message
  await expect(page.locator('h4')).toHaveText(/Thanks .* for your order!/);

  // Extract order number
  const orderNumber = await page.locator('p.text-sm strong').textContent();

  // Screenshot for record
  await page.screenshot({ path: 'Confirmation.png' });

  // Log order number
  console.log('Order Number:', orderNumber);

  return orderNumber;
}


export { clickItemByName, addToCart, verifyItemDetails, clickCheckoutButton, fillShippingAddress, clickSaveAndContinue, selectDeliveryMethod, useShippingAsBilling, fillCreditCardDetails, verifyOrderConfirmation };
