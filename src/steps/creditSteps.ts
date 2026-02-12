import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { CustomWorld } from '../support/custom-world';

/**
 * Navigates to the credit page.
 */
Given('que navego a la página de crédito digital', async function (this: CustomWorld) {
  await this.creditPage.navigate();
});

/**
 * Consults the minimum requirements section.
 */
When('consulto los requisitos mínimos', async function (this: CustomWorld) {
  await this.creditPage.checkRequirements();
});

/**
 * Performs a credit simulation.
 * @param amount The credit amount.
 * @param term The payment term.
 */
When('realizo una simulación de crédito por {string} a {string}', async function (this: CustomWorld, amount: string, term: string) {
  await this.creditPage.simulateCredit(amount, term);
});

/**
 * Verifies that the monthly quota is displayed.
 */
Then('debería ver la cuota mensual aproximada', async function (this: CustomWorld) {
  await this.creditPage.verifySimulationResult();
});

/**
 * Verifies specific results in the simulation from a data table.
 * @param dataTable The Cucumber data table containing expected results.
 */
Then('debería ver los siguientes resultados en la simulación:', async function (this: CustomWorld, dataTable: DataTable) {
  const expectedTexts = dataTable.rows().map(row => row[1]);
  await this.creditPage.verifySpecificTexts(expectedTexts);
});

/**
 * Verifies the simulation and checks for a specific quota.
 * @param expectedQuota The expected quota amount.
 */
Then('verifico la simulación y valido la cuota {string}', async function (this: CustomWorld, expectedQuota: string) {
  await this.creditPage.verifyQuota(expectedQuota);
});

/**
 * Requests the credit with a specific document number.
 * @param docNumber The citizenship document number.
 */
When('solicito el crédito con cédula de ciudadanía número {string}', async function (this: CustomWorld, docNumber: string) {
  await this.signInPage.initiateRequest(docNumber);
});

/**
 * Verifies that the user is redirected to the identity validation page.
 */
Then('debería ser redirigido a la validación de identidad', async function (this: CustomWorld) {
  await this.signInPage.verifyIdentityValidationPage();
});

/**
 * Sets up the simulator with a specific amount.
 * @param amount The credit amount.
 */
Given('que estoy en el simulador con el monto {string} ingresado', async function (this: CustomWorld, amount: string) {
  await this.creditPage.navigate();
  await this.creditPage.enterAmount(amount);
});

/**
 * Selects a specific term in the simulator.
 * @param term The term in months.
 */
When('selecciono el plazo de {string} meses', async function (this: CustomWorld, term: string) {
  await this.creditPage.selectTerm(term);
  await this.creditPage.clickSimulate();
});

/**
 * Verifies the calculated monthly quota.
 * @param expectedQuota The expected quota amount.
 */
Then('la cuota mensual calculada debe ser {string}', async function (this: CustomWorld, expectedQuota: string) {
  await this.creditPage.verifyQuotaAmount(expectedQuota);
});
