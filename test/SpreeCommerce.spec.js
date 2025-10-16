// Playwright core imports
import { test, expect } from '@playwright/test';

// Navigation helpers
import { launchSpreeCommerce, selectSaleTab } from './utils/navigation';

// Authentication helpers
import { loginToSpree } from './helpers/aut';

// Checkout and catalog actions
import {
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
} from './helpers/actions';


test('test', async ({ page }) => {
   test.setTimeout(60_000); // 60 seconds

   // Test user credentials
   const testUser = {
      email: 'rommel.e.cruz@gmail.com',
      password: 'Password01',
   }; //test user to login 

   // Item to purchase
   const itemName = 'Gold-Framed Glasses'; //item to select

   // Shipping address details
   const shippingInfo = {
      country: 'Philippines',
      firstname: 'Rommel',
      lastname: 'Cruz',
      address1: 'Unit 4147 Tower 5 New Bridge Condo',
      city: 'Manila',
      zipcode: '1234',
   }; //Shipping details

   // Launch site and login
   await launchSpreeCommerce(page);                      // Open Spree Commerce demo site
   await loginToSpree(page, testUser);                   // Log in with test credentials

   // Navigate and select product
   await selectSaleTab(page);                            // Click on "Sale" tab
   await clickItemByName(page, itemName);                // Select item by name
   await addToCart(page);                                // Add item to cart

   // Verify item details in cart
   await verifyItemDetails(page, {
      name: 'Gold-Framed Glasses',
      price: '$54.99',
      quantity: '1',
     });

   // Proceed through checkout flow
   await clickCheckoutButton(page);                      // Click "Checkout"
   await fillShippingAddress(page, shippingInfo);        // Fill shipping address form
   await clickSaveAndContinue(page);                     // Continue to delivery method
   await selectDeliveryMethod(page, 'Standard');         // Choose delivery option
   await clickSaveAndContinue(page);                     // Continue to billing
   await useShippingAsBilling(page);                     // Use shipping address for billing
   await fillCreditCardDetails(page);                    // Enter payment details

   // Confirm order and capture order number
   const orderNumber = await verifyOrderConfirmation(page); // Validate confirmation message
});

