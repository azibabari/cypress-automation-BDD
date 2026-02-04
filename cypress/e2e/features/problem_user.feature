@problem_user
Feature: Problem User Functionality
  As a problem user
  I may experience various issues with the application
  To verify that known issues are documented and handled

  Background:
    Given I am on the SauceDemo login page

  @smoke @login
  Scenario: Problem user can login successfully
    When I login with username "problem_user" and password "secret_sauce"
    Then I should be redirected to the products page
    And I should see the page title "Products"

  @bug @images
  Scenario: Problem user experiences image display issues
    Given I login as "problem_user"
    When I am on the products page
    Then I should see products displayed
    And product images may not display correctly

  @cart
  Scenario: Problem user can add working products to cart successfully
    Given I login as "problem_user"
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show 1 item
    When I click on the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart

  @bug @cart @add-to-cart
  Scenario: Problem user cannot add Bolt T-Shirt to cart
    Given I login as "problem_user"
    When I add "Sauce Labs Bolt T-Shirt" to the cart
    Then the cart badge should show 1 item
    When I click on the shopping cart
    Then I should see "Sauce Labs Bolt T-Shirt" in the cart

  @bug @cart @add-to-cart
  Scenario: Problem user cannot add Fleece Jacket to cart
    Given I login as "problem_user"
    When I add "Sauce Labs Fleece Jacket" to the cart
    Then the cart badge should show 1 item
    When I click on the shopping cart
    Then I should see "Sauce Labs Fleece Jacket" in the cart

  @bug @cart @add-to-cart
  Scenario: Problem user cannot add Test.allTheThings() T-Shirt to cart
    Given I login as "problem_user"
    When I add "Test.allTheThings() T-Shirt (Red)" to the cart
    Then the cart badge should show 1 item
    When I click on the shopping cart
    Then I should see "Test.allTheThings() T-Shirt (Red)" in the cart

  @cart @remove-from-cart
  Scenario: Problem user can remove items from cart successfully
    Given I login as "problem_user"
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I click on the shopping cart
    Then I should see 2 products in the cart
    When I remove "Sauce Labs Backpack" from the cart
    Then I should not see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bike Light" in the cart
    And the cart should contain 1 item

  @bug @sorting
  Scenario: Problem user sorting does not work
    Given I login as "problem_user"
    When I am on the products page
    And I sort products by "Price (low to high)"
    Then products should be sorted by price in ascending order

  @bug @product-details
  Scenario: Problem user can view product details
    Given I login as "problem_user"
    When I am on the products page
    And I click on product "Sauce Labs Backpack"
    Then I should see the product details page
    But the product information may display incorrectly

  @bug @cart @multiple-products
  Scenario: Problem user experiences issues when adding problematic products
    Given I login as "problem_user"
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bolt T-Shirt" to the cart
    And I add "Sauce Labs Fleece Jacket" to the cart
    Then the cart badge should show 3 items
    When I click on the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bolt T-Shirt" in the cart
    And I should see "Sauce Labs Fleece Jacket" in the cart

  @logout
  Scenario: Problem user can logout successfully
    Given I login as "problem_user"
    When I logout from the application
    Then I should be redirected to the login page

  @e2e @cart
  Scenario: Problem user complete shopping flow with working products
    Given I login as "problem_user"
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show 2 items
    When I click on the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bike Light" in the cart
    When I remove "Sauce Labs Bike Light" from the cart
    Then I should see 1 product in the cart
    And I should see "Sauce Labs Backpack" in the cart

