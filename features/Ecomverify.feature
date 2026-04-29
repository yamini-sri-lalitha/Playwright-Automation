Feature: E-commerce Application 2
  @API
  Scenario Outline: Verifying the login functionality with invalid credentials
    Given Login using "<username>" and "<password>"
    Then Verify login failure message

  Examples:
    | username                        | password     |
    | yamini                          | Yashna@021224 | 
    | bharath                         | Yashna@021224 | 

    