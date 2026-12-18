
const { test, expect } = require('@playwright/test');

const RegistrationPage = require('../pages/RegistrationPage');
const testData = require('../test-data/testData');

test.describe('Demo Web Shop - Complete Checkout', () => {

    test('Register, add product and complete checkout', async ({ page }) => {

        const user = testData.registrationUser;

        const registrationPage = new RegistrationPage(page);

        // =====================================
        // STEP 1: Register new user using Faker
        // =====================================

        await registrationPage.navigateToRegistration();

        await registrationPage.registerUser(user);

        await expect(registrationPage.successMessage)
            .toContainText('Your registration completed');

        console.log('Registration successful:', user.email);

        await registrationPage.continueButton.click();

        // =====================================
        // STEP 2: Open Build your own computer
        // =====================================

        await page.goto("https://demowebshop.tricentis.com/build-your-own-computer");

        await expect(
            page.getByRole('heading', {
                name: 'Build your own computer'
            })
        ).toBeVisible();

        console.log('Product page opened');

        // =====================================
        // STEP 3: Select HDD - 320 GB
        // =====================================

        const hdd320GB = page.getByRole('radio', {
            name: '320 GB',
            exact: true
        });

        await hdd320GB.check();

        await expect(hdd320GB).toBeChecked();

        console.log('320 GB HDD selected');

        // =====================================
        // STEP 4: Add product to cart
        // =====================================

        const addToCartButton = page.locator(
            '.overview .add-to-cart-button'
        );

        await addToCartButton.scrollIntoViewIfNeeded();
        await addToCartButton.click();

        await expect(
            page.locator('.bar-notification.success')
        ).toContainText('The product has been added');

        console.log('Product added to cart');

        // =====================================
        // STEP 5: Open Shopping Cart
        // =====================================

        await page.getByRole('link', {
            name: /^Shopping cart \(\d+\)$/
        }).click();

        await expect(page).toHaveURL(/cart/);

        await expect(
            page.locator('.cart-item-row')
                .filter({ hasText: 'Build your own computer' })
        ).toBeVisible();

        console.log('Shopping cart opened');

        // =====================================
        // STEP 6: Accept Terms and Checkout
        // =====================================

        await page.locator('#termsofservice').check();

        await expect(
            page.locator('#termsofservice')
        ).toBeChecked();

        await page.locator('#checkout').click();

        console.log('Checkout started');

        // =====================================
        // STEP 7: Fill Billing Address
        // =====================================

        
// =====================================
// STEP 7: Fill Billing Address
// =====================================

// Verify Billing Address section is visible
await expect(
    page.getByRole('heading', { name: 'Billing address' })
).toBeVisible();

// First name, last name and email are already populated
// Fill the remaining billing details

await page.locator('#BillingNewAddress_Company')
    .fill('Demo Company');

// Select Country
await page.locator('#BillingNewAddress_CountryId')
    .selectOption({ label: 'United States' });

// Wait for state dropdown to load
const stateDropdown = page.locator(
    '#BillingNewAddress_StateProvinceId'
);

await expect(stateDropdown).toBeEnabled();

await stateDropdown.selectOption({
    label: 'New York'
});

// Fill City
await page.locator('#BillingNewAddress_City')
    .fill('New York');

// Fill Address
await page.locator('#BillingNewAddress_Address1')
    .fill('123 Demo Street');

// Fill Zip Code
await page.locator('#BillingNewAddress_ZipPostalCode')
    .fill('10001');

// Fill Phone Number
await page.locator('#BillingNewAddress_PhoneNumber')
    .fill('2125550100');

console.log('Billing address details entered');

// Click Continue
await page.locator(
    '#billing-buttons-container .new-address-next-step-button'
).click();

console.log('Billing address completed');

        

        
// =====================================
// STEP 8: Select Shipping Address
// =====================================

// Existing address is already selected.
// Do not select index 1 because it may be "New Address".

const shippingAddress = page.getByRole('combobox', {
    name: /Select a shipping address/
});

await expect(shippingAddress).toBeVisible();

// Click Continue in Shipping Address section
const shippingContinueButton = page.locator(
    '#checkout-step-shipping'
).getByRole('button', {
    name: 'Continue'
});

await shippingContinueButton.click();

// Verify that Shipping Method is now active
await expect(
    page.getByRole('radio').first()
).toBeVisible();

console.log('Shipping address completed');



        
// =====================================
// STEP 9: Select Shipping Method
// =====================================

const shippingMethod = page.locator(
    'input[name="shippingoption"]'
);

await expect(shippingMethod.first()).toBeVisible();

await shippingMethod.first().check();

await page.locator(
    '#shipping-method-buttons-container .button-1'
).click();

console.log('Shipping method selected');

// Verify Payment Method section is active
await expect(
    page.locator('input[name="paymentmethod"]').first()
).toBeVisible();



        
// =====================================
// STEP 10: Select Payment Method
// =====================================

const paymentMethod = page.locator(
    'input[name="paymentmethod"]'
);

await expect(paymentMethod.first()).toBeVisible();

await paymentMethod.first().check();

await page.locator(
    '#payment-method-buttons-container .button-1'
).click();

console.log('Payment method selected');


        // =====================================
        // STEP 11: Continue Payment Information
        // =====================================

        const paymentInfoContinue = page.locator(
            '#payment-info-buttons-container .button-1'
        );

        if (await paymentInfoContinue.count() > 0) {
            await paymentInfoContinue.click();
        }

        console.log('Payment information step completed');

        // =====================================
        // STEP 12: Confirm Order
        // =====================================

        const confirmButton = page.locator(
            '.confirm-order-next-step-button'
        );

        await expect(confirmButton).toBeVisible();

        await confirmButton.click();

        console.log('Confirm Order clicked');

        // =====================================
        // // STEP 13: Verify Order Confirmation
        // // =====================================

        // await expect(
        //     page.locator('.order-completed')
        // ).toContainText(
        //     'Your order has been successfully processed!'
        // );

        // const orderNumber = page.locator('.order-number');

        // await expect(orderNumber).toBeVisible();

        // console.log('Order placed successfully');

        // console.log(
        //     'Order details:',
        //     await orderNumber.innerText()
        // );

    });

});

