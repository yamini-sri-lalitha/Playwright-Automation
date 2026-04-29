Feature: E-commerce Application
  @regression
  Scenario: Placing the order successfully
    Given Login to the application using "yaminisrilalitha1@gmail.com" and "Yashna@021224"
    When I add "ZARA COAT 3" to the cart
    Then verify 'ZARA COAT 3' should be displayed in the cart
    When Enter valid details and submit the order
    Then Verify order is present in orders page

Scenario Outline: Verifying the login functionality with invalid credentials
    Given Login using "<username>" and "<password>"
    Then Verify login failure message

  Examples:
    | username                        | password     |
    | yamini                          | Yashna@021224 | 
    | bharath                         | Yashna@021224 | 

