
import { test, expect } from '@playwright/test';
import { categories } from '../data/categories';
import { formData } from '../data/formData';
import { orderFormFieldIds } from '../constants/elements';
import { waitForApiResponse } from '../helper_functions/apiresponse';

test('SMOKE-01 Can complete purchase flow', async ({ page }) => {

  // Test configuration
  const productCount = 2;
  const endpointCategory = '/bycat';
  const endpointAddCart = '/addtocart';
  const endpointCart = '/viewcart';
  const endpointDeleteCart = '/deletecart';
  const endpointViewCart = '/cart.html'

  let productTitle: string;
  let productPrice: number;

  // Navigate to storefront
  await test.step('Open storefront', async () => {

    await page.goto('/');

    await expect(page.getByText('PRODUCT STORE Home')).toBeVisible();

  });

  // Select first available product
  await test.step('Select product', async () => {

    const category = categories[0];

    // Init api-response from category-endpoint
    const categoryResponsePromise = waitForApiResponse(
      page, endpointCategory, 'POST', 200
    );

    await page.getByRole('link', { name: category.name }).click();

    // Await response and parse result, verify items returned
    const response = await categoryResponsePromise;
    const responseData = await response.json();

    expect(responseData.Items.length).toBeGreaterThan(0);

    // Parse product data from first selected product
    const product = responseData.Items[0];

    productTitle = product.title;
    productPrice = Number(product.price);

    // Navigate to first product
    await page.getByRole('link', { name: productTitle }).click();

    // Verify firt product title found and price matches
    await expect(
      page.getByRole('heading', { name: productTitle })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', { name: `$${productPrice}` })
    ).toBeVisible();

  });

  // Add product to cart twice
  await test.step('Add products to cart', async () => {

    for (let i = 0; i < productCount; i++) {

      // Init add-to-cart promise
      const addCartPromise = waitForApiResponse(
        page, endpointAddCart, 'POST', 200
      );

      await page.getByRole('link', { name: 'Add to cart' }).click();

      const response = await addCartPromise;
      // Verify cart updated successfully      
      expect(response.status()).toBe(200);

    }

  });

  // Navigate to cart and verify contents
  await test.step('Verify cart', async () => {

    // Init cart loading promise
    const cartResponsePromise = waitForApiResponse(
      page, endpointCart, 'POST', 200
    );

    // Navigate via URL to cart
    await page.goto(endpointViewCart);

    const response = await cartResponsePromise;
    const responseData = await response.json();

    // Verify correct number of products in cart on response
    expect(responseData.Items).toHaveLength(productCount);

    const productPriceTotal = productPrice * productCount;

    // Verify elements
    await expect(
      page.getByRole('heading', { name: 'Products' })
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: 'Place Order' })
    ).toBeVisible();

    // Verify rendered products and count
    const cartRows = page.locator('#tbodyid tr.success');

    await expect(cartRows).toHaveCount(productCount);

    // Verify rendered rows contain matching product information
    for (const row of await cartRows.all()) {
      await expect(row.locator('td').nth(1)).toHaveText(productTitle);
      await expect(row.locator('td').nth(2)).toHaveText(String(productPrice));
    }

    // Verify cart total
    await expect(
      page.locator('#totalp')
    ).toHaveText(String(productPriceTotal));

  });

  // Complete purchase
  await test.step('Complete purchase', async () => {

    const productPriceTotal = productPrice * productCount;

    await page.getByRole('button', { name: 'Place Order' }).click();

    // Verify order form visible
    await expect(
      page.getByRole('button', { name: 'Purchase' })
    ).toBeVisible();

    // Verify order form sum
    await expect(
      page.locator('#totalm')
    ).toContainText(`Total: ${productPriceTotal}`);

    // Verify form fields
    for (const field of orderFormFieldIds) {
      await expect(page.locator(`#${field}`)).toBeVisible();
    }

    // Fill and verify form fields
    for (const [field, value] of Object.entries(formData)) {

      const input = page.locator(`#${field}`);

      await input.fill(value);
      await expect(input).toHaveValue(value);

    }

    // Init cart deletion promise
    const deleteCartPromise = waitForApiResponse(
      page, endpointDeleteCart, 'POST', 200
    );

    // Confirm order
    await page.getByRole('button', { name: 'Purchase' }).click();

    // Wait cart deletion response
    await deleteCartPromise;

    // Verify purchase confirmation
    const confirmation = page.locator('.sweet-alert');

    await expect(
      confirmation.getByRole('heading', {
        name: 'Thank you for your purchase!'
      })
    ).toBeVisible();

    // Verify fields on confirmation
    const confirmationText = confirmation.locator('p');
    // Sum
    await expect(confirmationText).toContainText(
      `Amount: ${productPriceTotal} USD`
    );
    // Card-number
    await expect(confirmationText).toContainText(
      `Card Number: ${formData.card}`
    );
    // Name on order
    await expect(confirmationText).toContainText(
      `Name: ${formData.name}`
    );

    // Verify confirmation date (Pacific-locale)
    const expectedDate = new Date().toLocaleDateString('en-US', {
      timeZone: 'Pacific/Pago_Pago'
    });
    // Date
    await expect(confirmationText).toContainText(
      `Date: ${expectedDate}`
    );

    // Close confirmation
    const okButton = confirmation.locator('button.confirm');

    await okButton.click();

    // Expect confirmation to disappear
    await expect(confirmation).toBeHidden();

  });

});
