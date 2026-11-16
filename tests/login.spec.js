
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const testData = require('../test-data/testData');

test.describe('Demo Web Shop - Login Tests', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        // Navigate to website
        await loginPage.navigateToWebsite();

        // Click Login
        await loginPage.clickLoginLink();

        // Verify Login page
        await expect(loginPage.loginHeading)
            .toContainText('Welcome, Please Sign In!');

    });

    test('Verify successful login with valid credentials', async ({ page }) => {

        // Verify test credentials exist
        expect(testData.validUser.email).toBeTruthy();
        expect(testData.validUser.password).toBeTruthy();

        // Enter credentials and login
        await loginPage.login(
            testData.validUser.email,
            testData.validUser.password
        );

        // Verify successful login
        await expect(loginPage.logoutLink).toBeVisible();

        // Verify logged-in email
        await expect(loginPage.accountLink)
            .toContainText(testData.validUser.email);

    });

});

