Feature: Playwright website

  Scenario: Verify the Playwright homepage
    Given I open the Playwright website
    Then the page title should contain "Playwright"
