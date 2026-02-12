Feature: Simulación y solicitud de crédito - Banco Caja Social

  Scenario: Simulación y solicitud de crédito exitosa
    Given que navego a la página de crédito digital
    When consulto los requisitos mínimos
    And realizo una simulación de crédito por "10000000" a "24 meses"
    Then debería ver la cuota mensual aproximada
    When solicito el crédito con cédula de ciudadanía número "1034293234"
    Then debería ser redirigido a la validación de identidad



  @multiple_simulations
  Scenario Outline: Simulación de crédito a múltiples plazos
    Given que navego a la página de crédito digital
    When realizo una simulación de crédito por "20000000" a "<plazo> meses"
    Then verifico la simulación y valido la cuota "<cuota>"

    Examples:
      | plazo | cuota            |

      | 36    | $718.523 pesos   |
            | 48    | $582.308 pesos   |

      
        @simulation
        Scenario: CP11 - Validación de cálculo plazo 12 meses
          Given que estoy en el simulador con el monto "20000000" ingresado
          When selecciono el plazo de "12" meses
          Then la cuota mensual calculada debe ser "$1.294.541 pesos"
      
        @simulation
        Scenario: CP12 - Validación de cálculo plazo 24 meses
          Given que estoy en el simulador con el monto "20000000" ingresado
          When selecciono el plazo de "24" meses
          Then la cuota mensual calculada debe ser "$994.541 pesos"
      
        @simulation
        Scenario: CP13 - Validación de cálculo plazo 36 meses
          Given que estoy en el simulador con el monto "20000000" ingresado
          When selecciono el plazo de "36" meses
          Then la cuota mensual calculada debe ser "$718.523 pesos"
      
        @simulation
        Scenario: CP14 - Validación de cálculo plazo 48 meses
          Given que estoy en el simulador con el monto "20000000" ingresado
          When selecciono el plazo de "48" meses
          Then la cuota mensual calculada debe ser "$582.308 pesos"
      
        @simulation
        Scenario: CP15 - Validación de cálculo plazo 60 meses
          Given que estoy en el simulador con el monto "20000000" ingresado
          When selecciono el plazo de "60" meses
          Then la cuota mensual calculada debe ser "$501.988 pesos"
      
        @api


  @api
  Scenario: Validar detalles del perfil de usuario
    Given que configuro el endpoint de Instagram API
    When realizo una petición POST para obtener el perfil del usuario "leomessi"
    Then el código de respuesta debe ser 200
    And el perfil debe contener los siguientes detalles:
      """
      {
        "username": "leomessi",
        "full_name": "Leo Messi",
        "biography": "Bienvenidos a la cuenta oficial de Instagram de Leo Messi / Welcome to the official Leo Messi Instagram account"
      }
      """