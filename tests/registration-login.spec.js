// used for registration and login tests


const { test, expect } = require('@playwright/test');

const RegistrationPage = require('../pages/RegistrationPage');
const LoginPage = require('../pages/LoginPage');

const testData = require('../test-data/testData');

test.describe('Demo Web Shop - Registration and Login', () => {

    test('Register new user and login with same credentials', async ({ page }) => {

        const user = testData.registrationUser;

        const registrationPage = new RegistrationPage(page);
        const loginPage = new LoginPage(page);

        // STEP 1: Open Registration page
        await registrationPage.navigateToRegistration();

        await expect(page).toHaveURL(/register/);

        // STEP 2: Enter random user details and register
        await registrationPage.registerUser(user);

        // STEP 3: Verify successful registration
        await expect(registrationPage.successMessage)
            .toContainText('Your registration completed');

        console.log('Registration successful');
        console.log('Generated Email:', user.email);

        // STEP 4: Click Continue
        await registrationPage.continueButton.click();

        // STEP 5: Logout if registration automatically logged in
        if (await loginPage.logoutLink.isVisible()) {
            await loginPage.logoutLink.click();
        }

        // STEP 6: Navigate to Login page
        await loginPage.loginLink.click();

        await expect(page).toHaveURL(/login/);

        // STEP 7: Login using the SAME generated credentials
        await loginPage.login(user.email, user.password);

        // STEP 8: Verify successful login
        await expect(loginPage.logoutLink).toBeVisible();

        // STEP 9: Verify logged-in email
        await expect(
            page.getByRole('link', {
                name: user.email,
                exact: true
            })
        ).toBeVisible();

        console.log('Login successful with registered credentials');

    });

});
