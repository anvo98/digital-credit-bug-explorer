# Banco Caja Social - Automatización de Crédito Digital

Este proyecto consiste en una suite de pruebas automatizadas end-to-end (E2E) para el flujo de solicitud y simulación de crédito digital del Banco Caja Social. La solución implementa el patrón de diseño Page Object Model (POM) para garantizar la mantenibilidad y escalabilidad del código.

## Tecnologías Utilizadas

*   **TypeScript**: Lenguaje principal del proyecto.
*   **Cucumber (BDD)**: Framework para la definición de escenarios de prueba en lenguaje natural (Gherkin).
*   **Playwright**: Motor de automatización para la interacción con navegadores web.
*   **Node.js**: Entorno de ejecución.

## Estructura del Proyecto

El proyecto sigue una estructura modular estándar:

*   **features/**: Contiene los archivos `.feature` con la descripción de los escenarios de prueba en Gherkin.
*   **src/api/**: Clases dedicadas a la interacción con APIs externas (ej. InstagramApi).
*   **src/pages/**: Page Objects que encapsulan los selectores y la lógica de interacción de cada página web (CreditPage, SignInPage).
*   **src/steps/**: Definiciones de pasos (Step Definitions) que vinculan los archivos `.feature` con el código TypeScript.
*   **src/support/**: Archivos de configuración global, hooks (setup/teardown) y definición del "World" compartido.
*   **test-results/**: Directorio donde se almacenan las capturas de pantalla de las pruebas fallidas.

## Instalación y Configuración

Para ejecutar este proyecto en un entorno local, asegúrese de tener instalado Node.js (versión 16 o superior).

1.  Clone el repositorio o descargue el código fuente.
2.  Instale las dependencias del proyecto ejecutando:
    ```bash
    npm install
    ```
3.  Instale los binarios de los navegadores necesarios para Playwright:
    ```bash
    npx playwright install chromium
    ```

## Ejecución de Pruebas

Las pruebas están configuradas para ejecutarse utilizando `cucumber-js`. A continuación se detallan los comandos principales.

### Ejecutar todas las pruebas
Ejecuta todos los escenarios definidos en el directorio `features`.
```bash
npm test
```

### Ejecutar escenarios por etiquetas (Tags)
Es posible ejecutar subconjuntos de pruebas utilizando las etiquetas definidas en los archivos `.feature`.

Para ejecutar las simulaciones de crédito:
```bash
npx cucumber-js --tags "@simulation"
```

Para ejecutar las pruebas de integración con API:
```bash
npx cucumber-js --tags "@api"
```

Para ejecutar escenarios detallados específicos:
```bash
npx cucumber-js --tags "@detailed"
```

## Reportes

Al finalizar la ejecución de las pruebas, se generan los siguientes artefactos:

*   **cucumber-report.html**: Un reporte en formato HTML ubicado en la raíz del proyecto que detalla el resultado de cada escenario y paso.
*   **Capturas de pantalla**: En caso de fallo, se toma automáticamente una captura de pantalla que se guarda en la carpeta `test-results`.