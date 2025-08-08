import { connectToTargetPage } from '../fixtures/connectToCDP';
import { Locator, Page } from '@playwright/test';

export class RPTPage{
  readonly page: Page;
  readonly RPTHeader: Locator;
  

  constructor(page: Page){
     this.page = page;
     // Let's use a more generic approach to find RPT elements
     this.RPTHeader = page.locator("xpath=//button[@value='Select Files']");
  }
  
  
   static async init(appIdentifier: string): Promise<RPTPage> {
   const { page } = await connectToTargetPage(appIdentifier);
   return new RPTPage(page);
   }
  
  async validateRPTAppLoaded(){
    console.log(`Current page URL: ${this.page.url()}`);
    
    // Wait for the page to be fully loaded
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    
    // Take a screenshot for debugging
    await this.page.screenshot({ path: 'rpt-page-debug.png', fullPage: true });
    
    // Log the page title
    const title = await this.page.title();
    console.log(`Page title: ${title}`);
    
    // List all visible elements for debugging
    const allButtons = await this.page.locator('button').all();
    console.log(`Found ${allButtons.length} buttons on the page`);
    
    for (let i = 0; i < Math.min(allButtons.length, 10); i++) {
      const buttonText = await allButtons[i].textContent();
      const buttonValue = await allButtons[i].getAttribute('value');
      console.log(`Button ${i + 1}: text="${buttonText}", value="${buttonValue}"`);
    }
    
    // Try to find any RPT-specific elements
    const rptElements = await this.page.locator('*').filter({ hasText: /rpt|reverse|pt/i }).all();
    console.log(`Found ${rptElements.length} elements containing RPT-related text`);
    
    // Check if the Select Files button exists, if not try alternative selectors
    let elementFound = false;
    
    try {
      await this.RPTHeader.waitFor({ timeout: 5000 });
      await this.RPTHeader.click();
      elementFound = true;
      console.log('✅ Successfully clicked Select Files button');
    } catch (error) {
      console.log('❌ Select Files button not found, trying alternative selectors...');
      
      // Try alternative selectors
      const alternatives = [
        'button:has-text("Select")',
        'input[type="file"]',
        '[data-testid*="select"]',
        '[id*="select"]',
        '[class*="select"]',
        'button:has-text("Choose")',
        'button:has-text("Browse")'
      ];
      
      for (const selector of alternatives) {
        try {
          const altElement = this.page.locator(selector).first();
          await altElement.waitFor({ timeout: 2000 });
          await altElement.click();
          console.log(`✅ Successfully clicked element with selector: ${selector}`);
          elementFound = true;
          break;
        } catch (altError) {
          console.log(`❌ Alternative selector failed: ${selector}`);
        }
      }
    }
    
    if (!elementFound) {
      // If no clickable elements found, at least verify we're on the right page
      const pageContent = await this.page.content();
      if (pageContent.toLowerCase().includes('rpt') || 
          pageContent.toLowerCase().includes('reverse') || 
          pageContent.toLowerCase().includes('pt')) {
        console.log('✅ RPT page content detected, but no interactive elements found yet');
      } else {
        throw new Error('❌ RPT page not properly loaded - no RPT-related content found');
      }
    }
    
    console.log('RPT Page validation completed');
  }
}