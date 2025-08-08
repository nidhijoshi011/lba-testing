import { test, expect } from '@playwright/test';
import { connectToTargetPage } from '../fixtures/connectToCDP';
import { RPTPage } from '../pages/RPTPage';
 
test('Validate RPT Page loads correctly', async () => {
  // Use 'rpt' as the app identifier to match your config
  const rptPage = await RPTPage.init('rpt');
  await rptPage.validateRPTAppLoaded();
  // Add assertions if needed
  
});