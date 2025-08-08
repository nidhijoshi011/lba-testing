import { chromium, Browser } from'playwright';

export async function connectToOpenfin(): Promise<Browser>{
 const browser = await chromium.connectOverCDP('http://localhost:9222');
 browser.contexts().forEach((isContext, idx) => {
    console.log(`Context ${idx}:`);
    isContext.pages().forEach((p, pidx)  => {
        console.log(`page ${pidx}: ${p.url()}`);
    });
 });
 return browser;

}