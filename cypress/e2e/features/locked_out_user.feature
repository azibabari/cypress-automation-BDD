@locked_out_user
Feature: Locked Out User Functionality
  As a locked out user
  I should not be able to access the application
  So that security is maintained

  Background:
    Given I am on the SauceDemo login page

  @smoke @negative @login
  Scenario: Locked out user cannot login
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message "Epic sadface: Sorry, this user has been locked out."
    And I should remain on the login page

  @negative @login
  Scenario: Locked out user sees appropriate error message
    When I enter username "locked_out_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should see an error message containing "locked out"
    And the error message should be displayed prominently
    And I should not be able to access the products page

  @negative @login
  Scenario: Locked out user error persists on multiple login attempts
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message "Epic sadface: Sorry, this user has been locked out."
    When I clear the login form
    And I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message "Epic sadface: Sorry, this user has been locked out."
    And I should remain on the login page

  @negative @security
  Scenario: Locked out user cannot bypass login with direct URL access
    When I attempt to login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message containing "locked out"
    When I try to access the products page directly
    Then I should be redirected to the login page

