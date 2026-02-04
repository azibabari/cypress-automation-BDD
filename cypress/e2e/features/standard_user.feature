@standard_user
Feature: Standard User Functionality
  As a standard user
  I want to be able to login and interact with the application
  So that I can browse and purchase products

  Background:
    Given I am on the SauceDemo login page

  @smoke @login
  Scenario: Standard user can login successfully
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page
    And I should see the page title "Products"

  @smoke @products
  Scenario: Standard user can view all products
    Given I login as "standard_user"
    When I am on the products page
    Then I should see 6 products displayed
    And each product should have a name, price, and image

  @cart @add-to-cart
  Scenario: Standard user can add products to cart
    Given I login as "standard_user"
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show 2 items
    When I click on the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bike Light" in the cart

  @cart @remove-from-cart
  Scenario: Standard user can remove products from cart
    Given I login as "standard_user"
    And I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    When I click on the shopping cart
    And I remove "Sauce Labs Backpack" from the cart
    Then I should not see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bike Light" in the cart
    And the cart should contain 1 item

  @cart @multiple-products
  Scenario: Standard user can add multiple products and proceed to checkout
    Given I login as "standard_user"
    When I add the following products to cart:
      | Sauce Labs Backpack      |
      | Sauce Labs Fleece Jacket |
      | Sauce Labs Onesie        |
    Then the cart badge should show 3 items
    When I click on the shopping cart
    Then I should see all added products in the cart
    And I should be able to proceed to checkout

  @products @sorting
  Scenario: Standard user can sort products by price
    Given I login as "standard_user"
    When I am on the products page
    And I sort products by "Price (low to high)"
    Then products should be sorted by price in ascending order

  @logout
  Scenario: Standard user can logout successfully
    Given I login as "standard_user"
    When I logout from the application
    Then I should be redirected to the login page

  @e2e @complete-flow
  Scenario: Standard user complete shopping flow
    Given I login as "standard_user"
    When I add "Sauce Labs Backpack" to the cart
    And I click on the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart
    When I continue shopping
    And I add "Sauce Labs Bike Light" to the cart
    And I click on the shopping cart
    Then I should see 2 products in the cart
    When I remove "Sauce Labs Bike Light" from the cart
    Then I should see 1 product in the cart
    And I should see "Sauce Labs Backpack" in the cart

