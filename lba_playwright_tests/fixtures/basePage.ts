import { Page } from 'playwright';
import { connectToTargetPage } from './connectToCDP';

export class BasePage {
    protected page: Page;

    constructor(page: Page){
        this.page = page;
    }

    async waitForElement(selector: string){
        await this.page.waitForSelector(selector, { timeout: 10000 })
    }
}