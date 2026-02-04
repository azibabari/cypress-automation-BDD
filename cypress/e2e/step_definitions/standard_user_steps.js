import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import CartPage from '../../support/pages/CartPage';
import ProductsPage from '../../support/pages/ProductsPage';


Then('I should see {int} products displayed', (count) => {
  ProductsPage.verifyProductCount(count);
});

Then('each product should have a name, price, and image', () => {
  cy.get('.inventory_item').each(($item) => {
    cy.wrap($item).find('.inventory_item_name').should('be.visible');
    cy.wrap($item).find('.inventory_item_price').should('be.visible');
    cy.wrap($item).find('.inventory_item_img').should('exist');
  });
});


Then('the cart badge should show {int} items', (count) => {
  ProductsPage.verifyCartBadgeCount(count);
});

Then('the cart badge should show {int} item', (count) => {
  ProductsPage.verifyCartBadgeCount(count);
});



Then('I should not see {string} in the cart', (productName) => {
  CartPage.verifyProductNotInCart(productName);
});

Then('I should see all added products in the cart', () => {
  cy.get('.cart_item').should('have.length.greaterThan', 0);
});

Then('the cart should contain {int} item', (count) => {
  CartPage.verifyCartItemCount(count);
});

Then('I should see {int} products in the cart', (count) => {
  CartPage.verifyCartItemCount(count);
});

Then('I should see {int} product in the cart', (count) => {
  CartPage.verifyCartItemCount(count);
});


When('I remove {string} from the cart', (productName) => {
  CartPage.removeProductFromCart(productName);
});


Then('I should be able to proceed to checkout', () => {
  cy.get('[data-test="checkout"]').should('be.visible').and('be.enabled');
});


When('I sort products by {string}', (sortOption) => {
  const sortMap = {
    'Price (low to high)': 'lohi',
    'Price (high to low)': 'hilo',
    'Name (A to Z)': 'az',
    'Name (Z to A)': 'za'
  };
  ProductsPage.sortProducts(sortMap[sortOption]);
});

Then('products should be sorted by price in ascending order', () => {
  cy.get('.inventory_item_price').then($prices => {
    const prices = [...$prices].map(el => parseFloat(el.innerText.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).to.deep.equal(sortedPrices);
  });
});



