import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Page, BrowserContext, APIRequestContext } from 'playwright';
import { CreditPage } from '../pages/CreditPage';
import { SignInPage } from '../pages/SignInPage';
import { InstagramApi } from '../api/InstagramApi';

/**
 * Custom World class for Cucumber.
 * Provides context (Page, API, POMs) to step definitions.
 */
export class CustomWorld extends World {
  page!: Page;
  context!: BrowserContext;
  apiContext!: APIRequestContext;
  creditPage!: CreditPage;
  signInPage!: SignInPage;
  instagramApi!: InstagramApi;

  /**
   * Initializes the CustomWorld.
   * @param options World options from Cucumber.
   */
  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
