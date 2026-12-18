
class CartPage {
    constructor(page) {
        this.page = page;

        // HDD configuration
        this.hdd320GB = page.getByRole('radio', {
            name: '320 GB',
            exact: true
        });

        // Add to cart button for the main product only
        this.addToCartButton = page.locator(
            '.overview .add-to-cart-button'
        );

        // Success notification
        this.successNotification = page.locator(
            '.bar-notification.success'
        );

        // Shopping cart
        //this.shoppingCartLink = page.locator('.ico-cart');
        this.shoppingCartLink = page.getByRole('link', {
    name: /^Shopping cart \(\d+\)$/
});
        this.cartItems = page.locator('.cart-item-row');
    }

    async navigateToProduct() {
        await this.page.goto('https://demowebshop.tricentis.com/build-your-own-computer');
    }

    async selectProductConfiguration() {
        await this.hdd320GB.check();
    }

    async addProductToCart() {

        // Verify that the button exists
        await this.addToCartButton.waitFor({
            state: 'visible'
        });

        // Scroll to the button
        await this.addToCartButton.scrollIntoViewIfNeeded();

        // Click Add to cart
        await this.addToCartButton.click();
    }

    async verifyAddToCartNotification() {
        await this.successNotification.waitFor({
            state: 'visible'
        });
    }

    async openShoppingCart() {
        await this.shoppingCartLink.click();
    }

    getProductInCart(productName) {
        return this.cartItems.filter({
            hasText: productName
        });
    }

    getProductQuantity(productName) {
        return this.getProductInCart(productName).locator(
            'input.qty-input'
        );
    }
}

module.exports = CartPage;
