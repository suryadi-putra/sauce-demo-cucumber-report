class loginPage {
  elements = {
    username: "#user-name",
    password: "#password",
    loginBtn: "#login-button",
    error: "[data-test='error']"
  };

  visit() { cy.visit("/v1/index.html"); }

  inputField(username, password) {
    cy.get(this.elements.username).type(username);
    cy.get(this.elements.password).type(password);
  }

  clickButton() {
    cy.get(this.elements.loginBtn).click();
  }


  assertErrorContains(msg) {
    cy.get(this.elements.error).should("contain", msg);
  }
}

export default new loginPage();