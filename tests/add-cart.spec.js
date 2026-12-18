const { test, expect } = require('@playwright/test');

const RegistrationPage = require('../pages/RegistrationPage');
const LoginPage = require('../pages/LoginPage');
const CartPage = require('../pages/CartPage');

const testData = require('../test-data/testData');

test.describe('Demo Web Shop - Add to Cart', () => {

    test('Register, login and add desktop product to cart', async ({ page }) => {

        // Get Faker generated user data
        const user = testData.registrationUser;

        // Create Page Objects
        const registrationPage = new RegistrationPage(page);
        const loginPage = new LoginPage(page);
        const cartPage = new CartPage(page);

        // =========================================
        // STEP 1: Register new user
        // =========================================

        await registrationPage.navigateToRegistration();

        await registrationPage.registerUser(user);

        await expect(registrationPage.successMessage)
            .toContainText('Your registration completed');

        console.log('Registration successful');
        console.log('Generated Email:', user.email);

        // =========================================
        // STEP 2: Continue after registration
        // =========================================

        await registrationPage.continueButton.click();

        // =========================================
        // STEP 3: Logout if already logged in
        // =========================================

        if (await loginPage.logoutLink.isVisible()) {
            await loginPage.logoutLink.click();
        }

        // =========================================
        // STEP 4: Login using same Faker data
        // =========================================

        await loginPage.loginLink.click();

        await loginPage.login(user.email, user.password);

        await expect(loginPage.logoutLink).toBeVisible();

        console.log('Login successful');

        // =========================================
        

       // STEP 5: Open product page
await cartPage.navigateToProduct();

await expect(page).toHaveURL(/build-your-own-computer/);

// STEP 6: Select HDD
await cartPage.selectProductConfiguration();

// STEP 7: Add product to cart
await cartPage.addProductToCart();

// // STEP 8: Verify notification
// await cartPage.verifyAddToCartNotification();

// await expect(cartPage.successNotification)
//     .toContainText('The product has been added');

// STEP 9: Open shopping cart
await cartPage.openShoppingCart();

// STEP 10: Verify product
const productName = 'Build your own computer';

await expect(
    cartPage.getProductInCart(productName)
).toBeVisible();

// STEP 11: Verify quantity
await expect(
    cartPage.getProductQuantity(productName)
).toHaveValue('1');
    });
});
