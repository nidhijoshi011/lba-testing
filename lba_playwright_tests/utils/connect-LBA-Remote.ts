import {chromium } from 'playwright';
import * as fs from 'fs';


const rawData = fs.readFileSync('./utils/test-data_RPT.json', 'utf-8');
const testData = JSON.parse(rawData);

( async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222') ;
  const context = browser.contexts()[0];
const pages = context.pages();
  
let rptPage:any =  null;
for(const page of pages){
  const url = page.url().toLowerCase();
  console.log(`checking page: ${url}`);
  if(url.includes('rpt')){
    rptPage = page;
    break;
  }
}
  if(!rptPage){
    console.error('RPT page not found');
  }
  //const rptPage = pages.find(page => page.url().includes ('rpt'));
  await rptPage.bringToFront();
  await rptPage.waitForLoadState('domcontentloaded');
  console.log('RPT page found and automated');
  await rptPage.waitForSelector('.ag-row');
  //const cell = rptPage.locator('.ag-row:first-child [col-id="identifier"]');
  //await cell.click();

  //await rptPage.keyboard.type('00115AAP4');

  for(let rowIndex =0; rowIndex < testData.length; rowIndex++){
    const row = testData[rowIndex];

    for(const [colId, value] of Object.entries(row)){
      const cell = rptPage.locator(`.ag-row:nth-child(${rowIndex +1}) [col-id="${colId}"]`);
      //await cell.scrollIntoViewIfNeeded();
      await cell.click({ timeout: 5000});
      await rptPage.keyboard.type(String(value));
      await rptPage.keyboard.press('Tab');

    }

  

  }
  console.log('identifier entered');

const button = rptPage?.locator("xpath=//button[@value='Select Files']");
await button.click();



})();

