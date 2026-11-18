
const { test, expect } = require('@playwright/test');

const RegistrationPage = require('../pages/RegistrationPage');

const testData = require('../test-data/testData');

test.describe('Demo Web Shop - Registration Tests', () => {

    let registrationPage;

    test.beforeEach(async ({ page }) => {

        registrationPage = new RegistrationPage(page);

        // Navigate to Registration page
        await registrationPage.navigateToRegistration();

        // Verify Registration page URL
        await expect(page).toHaveURL(/register/);

        // Verify Registration heading
        await expect(page.locator('h1'))
            .toContainText('Register');

    });

    test('Verify successful registration with valid details', async ({ page }) => {

        // Verify test data
        expect(testData.registrationUser.email).toBeTruthy();
        expect(testData.registrationUser.password).toBeTruthy();

        // Enter registration details
        await registrationPage.registerUser(testData.registrationUser);

        // Verify successful registration
        await expect(registrationPage.successMessage)
            .toContainText('Your registration completed');

        // Verify Continue button
        await expect(registrationPage.continueButton)
            .toBeVisible();

    });

});

