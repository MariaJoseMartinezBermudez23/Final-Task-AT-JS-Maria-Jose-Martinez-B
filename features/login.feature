Feature: Login in to SauceDemo

  Background:
    Given I am on the login page
    When I enter the username "standard_user" and the password "secret_sauce"
    And I click the login button

  Scenario: Successfully Login with a valid user
    Then I should be redirected to the inventory page

  Scenario: Verify product details
    When I click on the product "Sauce Labs Fleece Jacket"
    Then I should see the product title "Sauce Labs Fleece Jacket"
    And I add the product to the cart

  Scenario: Verify footer social links
    Then I should scroll to the footer
    And I should see social media links