import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import ProductsPage from '../../support/pages/ProductsPage';



Then('I should see products displayed', () => {
  cy.get('.inventory_item').should('have.length.greaterThan', 0);
});



Then('product images may not display correctly', () => {
  cy.get('.inventory_item_img').should('exist');
  cy.log('Note: Problem user may see incorrect product images');
});

Then('the cart badge should not be visible', () => {
  cy.get('.shopping_cart_badge').should('not.exist');
  cy.log('Note: Product was not added to cart due to known problem_user issue');
});

Then('the cart should be empty', () => {
  CartPage.verifyCartIsEmpty();
  cy.log('Note: Cart is empty because product failed to add');
});

When('I attempt to sort products by {string}', (sortOption) => {
  const sortMap = {
    'Price (low to high)': 'lohi',
    'Price (high to low)': 'hilo',
    'Name (A to Z)': 'az',
    'Name (Z to A)': 'za'
  };
  ProductsPage.sortProducts(sortMap[sortOption]);
  cy.log('Note: Problem user may experience sorting issues');
});

Then('the sorting functionality may not work as expected', () => {
  cy.get('.product_sort_container').should('be.visible');
  cy.log('Note: Problem user may experience sorting issues');
});

When('I click on product {string}', (productName) => {
  ProductsPage.clickProductName(productName);
});

Then('I should see the product details page', () => {
  cy.url().should('include', '/inventory-item.html');
  cy.get('.inventory_details').should('be.visible');
});

Then('the product information may display incorrectly', () => {
  cy.get('.inventory_details_name').should('exist');
  cy.log('Note: Problem user may see incorrect product information');
});

