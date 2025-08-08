import { BrowserContext, Page } from "@playwright/test";

export async function findDockPage(context: BrowserContext): Promise<Page | undefined> {
    for(const page of context.pages()) {
        const url = page.url();
        const title = await page.title();
        console.log(`Inspecting page url: ${url}', Title: ${title}`)
if (
    url.includes('https://workspace.openfin.co/workspace/21.0.16/dock') ||
    url.toLowerCase().includes('dock') ||
    url.toLowerCase().includes('blank') ||
    title.toLowerCase().includes('dock')
){
    console.log('Dock page not found');
    return page;
}

}
    console.log('Dock page not found in the current context')
    return undefined;


}