import {
  Given,
  Then
} from "@cucumber/cucumber";

Given("I open the Playwright website", async function () {
  console.log("Opening the Playwright website");
});

Then(
  "the page title should contain {string}",
  async function (expectedTitle: string) {
    console.log(`Expected page title to contain: ${expectedTitle}`);
  }
);
