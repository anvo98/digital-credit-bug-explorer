import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, request } from 'playwright';
import { CustomWorld } from './custom-world';
import * as fs from 'fs';

// Set global timeout for Cucumber steps
setDefaultTimeout(60 * 1000);

let browser: Browser;

/**
 * Runs once before all tests.
 * Launches the browser instance.
 */
BeforeAll(async function () {
  browser = await chromium.launch({ headless: true });
});

/**
 * Runs once after all tests.
 * Closes the browser instance.
 */
AfterAll(async function () {
  await browser.close();
});

/**
 * Runs before each scenario.
 * Sets up the browser context, page, API context, and initializes Page Objects.
 */
Before(async function (this: CustomWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(60000);
  
  // Initialize API Context with ignored HTTPS errors (common in test environments)
  this.apiContext = await request.newContext({
    ignoreHTTPSErrors: true
  });

  // Initialize POMs and API Helpers
  const { CreditPage } = require('../pages/CreditPage');
  const { SignInPage } = require('../pages/SignInPage');
  const { InstagramApi } = require('../api/InstagramApi');
  
  this.creditPage = new CreditPage(this.page);
  this.signInPage = new SignInPage(this.page);
  this.instagramApi = new InstagramApi(this.apiContext, this);
});

/**
 * Runs after each scenario.
 * Takes a screenshot (attached to report), checks for failure, and closes contexts.
 * @param scenario The current scenario object.
 */
After(async function (this: CustomWorld, scenario) {
    const screenshotPath = `test-results/${scenario.pickle.name.replace(/[^a-z0-9]/gi, '_')}.png`;
    
    
    if (!fs.existsSync('test-results')) {
        fs.mkdirSync('test-results');
    }

    
    try {
        const img = await this.page.screenshot({ path: screenshotPath, fullPage: true });
        await this.attach(img, 'image/png');
    } catch (e) {
        console.log('Failed to take screenshot (maybe context closed or API test only):', e);
    }

    if (scenario.result?.status === Status.FAILED) {
        console.log('Scenario failed');

    
        let severity = 'Medium'; // Default
        const tags = scenario.pickle.tags.map(tag => tag.name);
        if (tags.includes('@critical')) severity = 'Critical';
        else if (tags.includes('@high')) severity = 'High';
        else if (tags.includes('@low')) severity = 'Low';

    
        const steps = scenario.pickle.steps.map((step, index) => {
            return `${index + 1}. ${step.text}`;
        }).join('\n');

    
        const report = `
BUG REPORT
----------
SEVERITY: ${severity}

ERROR MESSAGE:
${scenario.result?.message}

REPRODUCTION STEPS:
${steps}
        `.trim();


        await this.attach(report, 'text/plain');
    }
    

    await this.page.close();
    await this.context.close();
    await this.apiContext?.dispose();
});
