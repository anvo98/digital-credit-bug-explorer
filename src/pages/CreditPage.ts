import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Banco Caja Social Digital Credit page.
 * Handles interactions and validations for the credit simulation and request flow.
 */
export class CreditPage {
  readonly page: Page;
  
  /** Element Locators */
  readonly requirementsTrigger: Locator;
  readonly requirementsText: Locator;
  readonly simulationTrigger: Locator;
  readonly amountInput: Locator;
  readonly termDropdown: Locator;
  readonly simulateButton: Locator;
  readonly simulationResultText: Locator;
  readonly inputsSimulator: Locator;

  /**
   * Initializes the CreditPage with the Playwright Page instance.
   * Sets up all the locators used in the page.
   * @param page The Playwright Page object.
   */
  constructor(page: Page) {
    this.page = page;

    
    this.requirementsTrigger = page.getByTestId('1');
    this.requirementsText = page.getByText('Ingresos desde 1 SMMLV');    
    this.simulationTrigger = page.getByTestId('2');
    this.amountInput = page.getByLabel('Autocomplete');
    this.termDropdown = page.getByLabel('¿A qué plazo?');
    this.simulateButton = page.getByRole('button', { name: 'Simule su crédito' });
    this.simulationResultText = page.getByText('Cuota mensual aproximada');
    this.inputsSimulator = page.locator('.inputs-simulator');
  }

  /**
   * Navigates to the digital credit page.
   */
  async navigate() {
    await this.page.goto('https://digital.bancocajasocial.com/credito');
  }

  /**
   * Expands and verifies the minimum requirements section.
   */
  async checkRequirements() {
    await this.requirementsTrigger.waitFor({ state: 'visible' });
    await this.requirementsTrigger.click();
    await expect(this.requirementsText).toBeVisible();
  }

  /**
   * Performs a credit simulation with the specified amount and term.
   * @param amount The amount to simulate (e.g., "1000000").
   * @param term The term in months (e.g., "12 meses").
   */
  async simulateCredit(amount: string, term: string) {
    await this.enterAmount(amount);
    await this.selectTerm(term);
    await this.clickSimulate();
  }

  /**
   * Enters the credit amount in the simulation input.
   * Step 1 of the simulation process.
   * @param amount The amount to enter.
   */
  async enterAmount(amount: string) {
    await this.simulationTrigger.waitFor({ state: 'visible' });
    await this.simulationTrigger.click();
    await this.amountInput.fill(amount);
    await this.amountInput.press('Enter');
  }

  /**
   * Selects the credit term from the dropdown.
   * Step 2 of the simulation process. Handles both "XX" and "XX meses" formats.
   * @param term The term to select.
   */
  async selectTerm(term: string) {
    const termValue = term.includes('meses') ? term : `${term} meses`;
    await this.termDropdown.click();
    await this.page.getByRole('option', { name: termValue }).click();
  }

  /**
   * Clicks the button to perform the simulation.
   * Step 3 of the simulation process.
   */
  async clickSimulate() {
    await expect(this.simulateButton).toBeEnabled();
    await this.simulateButton.click();
    // Wait for the simulation to process and UI to update
    await this.page.waitForTimeout(2000);
  }

  /**
   * Verifies the monthly quota amount.
   */
  async verifyQuotaAmount(expectedQuota: string) {
    await this.verifySimulationResult();
    await expect(this.page.getByText(expectedQuota)).toBeVisible();
  }

  /**
   * Verifies that the simulation result is visible.
   * Also logs the content of the simulation inputs for debugging purposes.
   */
  async verifySimulationResult() {
    await expect(this.simulationResultText).toBeVisible({ timeout: 10000 });
    
    // Capture the simulator content for debugging/validation
    const simulator = this.page.locator('#inputs-simulator');
    if (await simulator.count() > 0) {
      const content = await simulator.innerText();
      console.log('--- Contenido de inputs-simulator ---');
      console.log(content);
      console.log('-------------------------------------');
    }
  }

  /**
   * Verifies that a specific list of text strings is visible on the page.
   * @param texts Array of strings to verify.
   */
  async verifySpecificTexts(texts: string[]) {
    await this.verifySimulationResult(); // Print the content for debugging
    for (const text of texts) {
      await expect(this.page.getByText(text)).toBeVisible({ timeout: 10000 });
    }
  }

  /**
   * Verifies the simulation result and optionally checks for a specific quota amount.
   * @param expectedQuota The expected monthly quota text to verify (optional).
   */
  async verifyQuota(expectedQuota: string) {
    await this.verifySimulationResult();
    if (expectedQuota) {
      // Validate exact or partial match of the quota
      await expect(this.page.getByText(expectedQuota)).toBeVisible();
    }
  }
}
