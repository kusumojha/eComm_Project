# Complete Checkout E2E Test

## Overview

The `complete-checkout.spec.js` Playwright test exercises a customer journey on the
Tricentis Demo Web Shop: it registers a new user, configures a computer, adds it to
the cart, and advances through the checkout steps to the order confirmation action.

The test uses the page-object model for registration and generated customer data
from Faker. Checkout actions and assertions are performed directly in the test.

## Prerequisites

- Node.js and npm
- Project dependencies installed with `npm install`
- Playwright's Chromium browser installed (if needed, run
  `npx playwright install chromium`)
- Network access to `https://demowebshop.tricentis.com`

## Run the test

From the repository root, run:

```powershell
npx playwright test tests/complete-checkout.spec.js
```

The Playwright configuration uses the HTML reporter. After the run, open the
report with:

```powershell
npx playwright show-report
```

## Test flow

1. Register a customer using a generated first name, last name, email, gender,
   and password.
2. Confirm that registration succeeds and continue to the shop.
3. Open **Build your own computer** and confirm the product page is displayed.
4. Select the **320 GB** HDD option.
5. Add the configured computer to the cart and check for the success notification.
6. Open the shopping cart and confirm the computer is present.
7. Accept the terms of service and start checkout.
8. Enter the billing company, country, state, city, street address, ZIP code,
   and phone number. The registered first name, last name, and email are expected
   to be prepopulated.
9. Continue with the selected shipping address.
10. Select the first available shipping method and payment method.
11. Continue past payment information when that step's button is present.
12. Click **Confirm Order**.

## Assertions and completion criteria

The test verifies registration success, the product page heading, HDD selection,
the add-to-cart notification, cart URL and product presence, terms selection,
and visibility of key checkout controls and sections.

Currently, the test clicks **Confirm Order** but does not assert that the order
was successfully placed or capture an order number. The order-completion
assertions are commented out in the test, so a passing run confirms that the
confirmation action was reached, not that the site displayed a completed order.

## Test data and external side effects

`test-data/testData.js` creates registration data with Faker when the test module
loads. The email address includes a random suffix to reduce collisions. The test
submits a registration and proceeds through a checkout on a public demo store;
the store's availability, content, and behavior are outside this project's
control.
