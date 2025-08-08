/*import { test as base } from '@playwright/test';

import { ACTPage } from '../pages/ACTPage'
import { RPTPage } from '../pages/RPTPage'
import { INVPage } from '../pages/INVPage'



type AppFixtures = {
  appPage: ACTPage | RPTPage | INVPage ;
};

export const test = base.extend<AppFixtures>({
  appPage: async ({}, use, testInfo) => {
    const appName = testInfo.title.toLowerCase().includes('rpt')
      ? 'RPT'
      : testInfo.title.toLowerCase().includes('inv')
      ? 'INV'
      : 'ACT'; // default

    const { page } = await waitForAppContext(appName);

    const appPage =
      appName === 'RPT' ? new RPTPage(page)
      : appName === 'INV' ? new INVPage(page)
      : new ACTPage(page);

    await use(appPage);
  }
});

export { expect } from '@playwright/test';*/