
//For hardcoded values
// class RegistrationPage {

//     constructor(page) {
//         this.page = page;

//         // Registration link
//         this.registerLink = page.locator('.ico-register');

//         // Gender
//         this.femaleRadio = page.locator('#gender-female');
//         this.maleRadio = page.locator('#gender-male');

//         // Registration fields
//         this.firstNameField = page.locator('#FirstName');
//         this.lastNameField = page.locator('#LastName');
//         this.emailField = page.locator('#Email');
//         this.passwordField = page.locator('#Password');
//         this.confirmPasswordField = page.locator('#ConfirmPassword');

//         // Register button
//         this.registerButton = page.locator('#register-button');

//         // Success message
//         this.successMessage = page.locator('.result');

//         // Continue button
//         this.continueButton = page.locator('.register-continue-button');
//     }

//     async navigateToRegistration() {
//         await this.page.goto('https://demowebshop.tricentis.com');
//         await this.registerLink.click();
//     }

//     async selectGender(gender) {
//         if (gender.toLowerCase() === 'female') {
//             await this.femaleRadio.check();
//         } else {
//             await this.maleRadio.check();
//         }
//     }

//     async enterFirstName(firstName) {
//         await this.firstNameField.fill(firstName);
//     }

//     async enterLastName(lastName) {
//         await this.lastNameField.fill(lastName);
//     }

//     async enterEmail(email) {
//         await this.emailField.fill(email);
//     }

//     async enterPassword(password) {
//         await this.passwordField.fill(password);
//     }

//     async enterConfirmPassword(password) {
//         await this.confirmPasswordField.fill(password);
//     }

//     async clickRegisterButton() {
//         await this.registerButton.click();
//     }

//     async registerUser(user) {
//         await this.selectGender(user.gender);
//         await this.enterFirstName(user.firstName);
//         await this.enterLastName(user.lastName);
//         await this.enterEmail(user.email);
//         await this.enterPassword(user.password);
//         await this.enterConfirmPassword(user.password);
//         await this.clickRegisterButton();
//     }
// }

// module.exports = RegistrationPage;

//For test data using fakerjs


class RegistrationPage {

    constructor(page) {
        this.page = page;

        this.registerLink = page.locator('.ico-register');

        this.femaleRadio = page.locator('#gender-female');
        this.maleRadio = page.locator('#gender-male');

        this.firstNameField = page.locator('#FirstName');
        this.lastNameField = page.locator('#LastName');
        this.emailField = page.locator('#Email');
        this.passwordField = page.locator('#Password');
        this.confirmPasswordField = page.locator('#ConfirmPassword');

        this.registerButton = page.locator('#register-button');
        this.successMessage = page.locator('.result');
        this.continueButton = page.locator('.register-continue-button');
    }

    async navigateToRegistration() {
        await this.page.goto('https://demowebshop.tricentis.com');
        await this.registerLink.click();
    }

    async registerUser(user) {

        if (user.gender === 'Female') {
            await this.femaleRadio.check();
        } else {
            await this.maleRadio.check();
        }

        await this.firstNameField.fill(user.firstName);
        await this.lastNameField.fill(user.lastName);
        await this.emailField.fill(user.email);
        await this.passwordField.fill(user.password);
        await this.confirmPasswordField.fill(user.password);

        await this.registerButton.click();
    }

}

module.exports = RegistrationPage;

