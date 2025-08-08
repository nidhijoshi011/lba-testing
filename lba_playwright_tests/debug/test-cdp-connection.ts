import { connectToTargetPage } from '../fixtures/connectToCDP';
import * as dotenv from 'dotenv';

dotenv.config();

async function debugCDPConnection() {
  console.log('🔍 CDP Connection Debug Tool');
  console.log('============================');
  
  const wsEndpoint = process.env.WS_ENDPOINT;
  console.log(`WebSocket Endpoint: ${wsEndpoint}`);
  
  if (!wsEndpoint) {
    console.log('❌ WS_ENDPOINT not found in .env file');
    process.exit(1);
  }
  
  try {
    console.log('\n🚀 Attempting to connect to RPT page...');
    const { context, page } = await connectToTargetPage('rpt');
    
    console.log('\n📊 Connection successful! Page details:');
    console.log(`URL: ${page.url()}`);
    console.log(`Title: ${await page.title()}`);
    
    // Take a screenshot for debugging
    await page.screenshot({ path: 'debug-rpt-page.png', fullPage: true });
    console.log('📸 Screenshot saved as debug-rpt-page.png');
    
    // List all elements for debugging
    const allElements = await page.locator('*').all();
    console.log(`\n🔍 Found ${allElements.length} total elements on the page`);
    
    // Check for common button patterns
    const buttons = await page.locator('button').all();
    console.log(`\n🔘 Found ${buttons.length} buttons:`);
    
    for (let i = 0; i < Math.min(buttons.length, 10); i++) {
      const button = buttons[i];
      const text = await button.textContent();
      const value = await button.getAttribute('value');
      const id = await button.getAttribute('id');
      const className = await button.getAttribute('class');
      
      console.log(`  ${i + 1}. Text: "${text}" | Value: "${value}" | ID: "${id}" | Class: "${className}"`);
    }
    
    // Check for input elements
    const inputs = await page.locator('input').all();
    console.log(`\n📝 Found ${inputs.length} input elements:`);
    
    for (let i = 0; i < Math.min(inputs.length, 5); i++) {
      const input = inputs[i];
      const type = await input.getAttribute('type');
      const id = await input.getAttribute('id');
      const name = await input.getAttribute('name');
      
      console.log(`  ${i + 1}. Type: "${type}" | ID: "${id}" | Name: "${name}"`);
    }
    
    // Save page content for analysis
    const content = await page.content();
    require('fs').writeFileSync('debug-page-content.html', content);
    console.log('\n📄 Page content saved as debug-page-content.html');
    
    console.log('\n✅ Debug completed successfully!');
    
    await context.close();
    
  } catch (error) {
    console.log(`❌ Error: ${error}`);
    process.exit(1);
  }
}

// Run the debug function
debugCDPConnection().catch(console.error);
