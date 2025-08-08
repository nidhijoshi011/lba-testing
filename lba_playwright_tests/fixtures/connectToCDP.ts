import { chromium, BrowserContext, Page } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();
 
export async function connectToTargetPage(appIdentifier: string): Promise<{ context: BrowserContext, page: Page}> {
  const wsEndpoint = process.env.WS_ENDPOINT;
  if (!wsEndpoint) throw new Error('WS_ENDPOINT not found in .env');

  console.log(`Connecting to CDP at ${wsEndpoint}`);
  const browser = await chromium.connectOverCDP(wsEndpoint);
  const context = browser.contexts()[0];

  // Wait a bit for pages to stabilize
  await new Promise(resolve => setTimeout(resolve, 2000));

  // List all available pages for debugging
  const allPages = context.pages();
  console.log('Available pages:');
  for (const page of allPages) {
    console.log(`- ${page.url()}`);
  }

  let targetPage = context.pages().find((p: Page) => p.url().toLowerCase().includes(appIdentifier.toLowerCase()));

  if(!targetPage) {
    console.log(`Waiting for ${appIdentifier} page to appear...`);
    targetPage = await new Promise<Page>((resolve, reject) => {
      const timeout = setTimeout(() => {
        console.log(`Timeout: ${appIdentifier} window not found after 30 seconds`);
        reject(new Error(`${appIdentifier} window not found`));
      }, 30000); // Increased timeout
      
      context.on('page', async(page: Page) => {
        try {
          await page.waitForLoadState('domcontentloaded', { timeout: 10000 });
          console.log(`New page detected: ${page.url()}`);
          
          if (page.url().toLowerCase().includes(appIdentifier.toLowerCase())){
            console.log(`✅ Connected to ${appIdentifier} page: ${page.url()}`);
            clearTimeout(timeout);
            resolve(page);
          }
        } catch (error) {
          console.log(`Error waiting for page load: ${error}`);
        }
      });
    });
  } else {
    console.log(`✅ Found existing ${appIdentifier} page: ${targetPage.url()}`);
    // Ensure the page is fully loaded
    await targetPage.waitForLoadState('domcontentloaded');
  }

  return { context, page: targetPage };
}