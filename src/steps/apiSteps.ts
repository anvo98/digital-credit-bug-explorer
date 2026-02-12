import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/custom-world';

/**
 * Configures the Instagram API endpoint.
 * Although pre-configured in the class, this step allows for dynamic setup if needed.
 */
Given('que configuro el endpoint de Instagram API', async function (this: CustomWorld) {
  console.log('Endpoint configurado.');
});

/**
 * Performs a POST request to get a user profile.
 * @param username The Instagram username.
 */
When('realizo una petición POST para obtener el perfil del usuario {string}', async function (this: CustomWorld, username: string) {
  await this.instagramApi.getProfile(username);
});

/**
 * Verifies the response status code.
 * @param statusCode The expected status code.
 */
Then('el código de respuesta debe ser {int}', async function (this: CustomWorld, statusCode: number) {
  await this.instagramApi.verifyStatusCode(statusCode);
});

/**
 * Verifies specific details in the user profile response.
 * @param docString JSON string containing expected details.
 */
Then('el perfil debe contener los siguientes detalles:', async function (this: CustomWorld, docString: string) {
  const expectedDetails = JSON.parse(docString);
  await this.instagramApi.verifyProfileDetails(expectedDetails);
});