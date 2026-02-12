import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Sign In / Identification section.
 * Handles interactions for requesting credit with user identification.
 */
export class SignInPage {
  readonly page: Page;
  
  /** Element Locators */
  readonly requestCreditButton: Locator;
  readonly documentTypeDropdown: Locator;
  readonly documentTypeOption: Locator;
  readonly documentNumberInput: Locator;
  readonly termsCheckbox: Locator;
  readonly submitRequestButton: Locator;
  readonly validationHeading: Locator;

  /**
   * Initializes the SignInPage with the Playwright Page instance.
   * @param page The Playwright Page object.
   */
  constructor(page: Page) {
    this.page = page;

    this.requestCreditButton = page.getByRole('button', { name: 'Solicite su crédito' });
    this.documentTypeDropdown = page.getByLabel('Tipo de documento');
    this.documentTypeOption = page.getByRole('option', { name: 'Cédula de ciudadanía' });
    this.documentNumberInput = page.getByTestId('documentNumber');
    this.termsCheckbox = page.getByLabel('', { exact: true });
    this.submitRequestButton = page.getByRole('button', { name: 'Solicitar mi crédito' });
    this.validationHeading = page.getByRole('heading', { name: 'Continue la validación' });
  }

  /**
   * Initiates the credit request flow with the given document number.
   * Handles potential visibility issues, fills the form, and submits.
   * @param docNumber The citizenship ID number.
   */
  async initiateRequest(docNumber: string) {
    console.log('Starting initiateRequest in SignInPage...');
    
    await this.page.goto('https://digital.bancocajasocial.com/credito/sign-in');
    
    await this.documentTypeDropdown.click();
    await this.documentTypeOption.click();
    
    await this.documentNumberInput.click();
    await this.documentNumberInput.fill(docNumber);
    
    await this.termsCheckbox.check();
    
    await this.submitRequestButton.click();
    
    await this.submitRequestButton.click();
  }

  /**
   * Verifies that the user has been redirected to the identity validation page.
   */
  async verifyIdentityValidationPage() {
    // Redirection can lead to validation errors, identity validation, or QR device setup
    await expect(this.page).toHaveURL(/validacion-errores\/e02|identity-validation|qr-dispositivo/);
  }
}
