Feature: Login functionality

  Background:
  # Given I am on the login page  
  
  @loginsuccess
  Scenario: Successful login
  Given I open the login page
  When I login with "<user>" and "<pass>"
  Then I should be redirected to the dashboard  
  Examples:
    | user          | pass         |
    | standard_user | secret_sauce |

  @loginfailed
  Scenario Outline: Invalid login shows error
  Given I open the login page
  When I login with "<user>" and "<pass>"
  Then I should see error message "<msg>"
  Examples:
    | user           | pass          | msg                                         |
    | locked_out_user| secret_sauce  | Epic sadface: Sorry, this user has been locked out. |
    | standard_user  | wrong_password| Epic sadface: Username and password do not match any user in this service |