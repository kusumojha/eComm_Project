// Login using data created with fakerjs
class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.loginLink = page.locator('.ico-login');
        this.emailField = page.locator('#Email');
        this.passwordField = page.locator('#Password');
        this.loginButton = page.locator('input.login-button');
        this.logoutLink = page.locator('.ico-logout');
        //this.accountLink = page.locator('.account');
        this.accountLink = page.locator('.header-links .account');
        this.loginHeading = page.locator('h1');
    }

    // Navigate to website
    async navigateToWebsite() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    // Click Login link
    async clickLoginLink() {
        await this.loginLink.click();
    }

    // Enter email
    async enterEmail(email) {
        await this.emailField.fill(email);
    }

    // Enter password
    async enterPassword(password) {
        await this.passwordField.fill(password);
    }

    // Click Login button
    async clickLoginButton() {
        await this.loginButton.click();
    }

    // Complete login action
    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

}

module.exports = LoginPage;


