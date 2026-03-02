Feature: Bying two tickets in cinema
   Scenario: User books seats for a selected movie session
     Given User open cinema page "https://qamid.tmweb.ru/client/index.php" 
     And User choose movie tomorrow  '"Сталкер(1979)"' at "13:00"
     When User confirm booking for seats in row "5" and seat "7" and "8"
     Then User should see booking confirmation window

   Scenario: Bying two tickets in VIP
     Given User open cinema page "https://qamid.tmweb.ru/client/index.php" 
     And User choose movie tomorrow  "Ведьмак" at "20:00"
     When User confirm booking for seats in row "4" and seat "5" and "6"
     Then User should see booking confirmation window

   Scenario: User can't book already booked seats
     Given User open cinema page "https://qamid.tmweb.ru/client/index.php" 
     And User choose movie tomorrow  "Ведьмак" at "00:00"
     When User confirm booking for seats in row "7" and seat "2" and "3"
     Then User can't confirm booking for selected seats 

   