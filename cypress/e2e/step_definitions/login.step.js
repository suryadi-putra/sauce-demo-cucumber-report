import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../pages/login.object";

Given("I open the login page", () => {
  loginPage.visit();
});

When("I login with {string} and {string}", (user,pass) => {
  loginPage.inputField(user, pass);
});

Then("I should be redirected to the dashboard", () => {
  loginPage.clickButton();
  cy.url().should("include", "/inventory.html");
});

Then("I should see error message {string}", (msg) => {
  loginPage.clickButton();
  loginPage.assertErrorContains(msg);
});