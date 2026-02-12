import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { IWorld } from '@cucumber/cucumber';

/**
 * Helper class to interact with the Instagram API (via RapidAPI).
 */
export class InstagramApi {
  readonly request: APIRequestContext;
  readonly headers: { [key: string]: string };
  readonly world?: IWorld;
  private lastResponse: APIResponse | undefined;

  /**
   * Initializes the InstagramApi helper.
   * @param request The Playwright APIRequestContext.
   * @param world Optional Cucumber World instance for reporting.
   */
  constructor(request: APIRequestContext, world?: IWorld) {
    this.request = request;
    this.world = world;
    this.headers = {
      'Content-Type': 'application/json',
      'x-rapidapi-host': 'instagram120.p.rapidapi.com',
      'x-rapidapi-key': 'd36e6a9d27msh2089c2ce0cf2172p18ebcbjsn5415c5c781aa'
    };
  }

  /**
   * Fetches profile information for a specific Instagram username using a POST request.
   * @param username The Instagram username to fetch profile for.
   * @returns The APIResponse object.
   */
  async getProfile(username: string) {
    this.lastResponse = await this.request.post('https://instagram120.p.rapidapi.com/api/instagram/profile', {
      headers: this.headers,
      data: {
        username: username
      }
    });
    return this.lastResponse;
  }

  /**
   * Verifies the HTTP status code of the last received response.
   * @param code The expected HTTP status code (e.g., 200).
   */
  async verifyStatusCode(code: number) {
    expect(this.lastResponse).toBeDefined();
    expect(this.lastResponse!.status()).toBe(code);
  }

  /**
   * Verifies specific details in the profile response.
   * @param expectedDetails Object containing username, biography, and full_name.
   */
  async verifyProfileDetails(expectedDetails: { username: string, biography: string, full_name: string }) {
    expect(this.lastResponse).toBeDefined();
    const body = await this.lastResponse!.json();
    
    // Log the profile data for visibility
    const userData = body.result || body.data?.user || body.user || body; // Handle potential structure differences
    console.log('--- Profile Data (Extracted) ---');
    const actualData = {
        username: userData.username,
        full_name: userData.full_name,
        biography: userData.biography
    };
    console.log(JSON.stringify(actualData, null, 2));
    if (!userData.username) {
        console.log('--- Full Profile Response Body ---');
        console.log(JSON.stringify(body, null, 2));
    }
    console.log('-------------------------------');

    if (this.world) {
        await this.world.attach(`Expected Profile Details:\n${JSON.stringify(expectedDetails, null, 2)}\n\nActual Profile Details:\n${JSON.stringify(actualData, null, 2)}`, 'text/plain');
    }

    expect(userData.username).toBe(expectedDetails.username);
    expect(userData.full_name).toBe(expectedDetails.full_name);
    expect(userData.biography).toBe(expectedDetails.biography);
  }
}