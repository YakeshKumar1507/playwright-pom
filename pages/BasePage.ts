import {Page,Locator}   from "@playwright/test";

export class BasePage {

    protected  readonly page: Page;

    constructor(page:Page) {
        this.page = page;
    }

    async navigate(url:string) {
        await this.page.goto(url)
    }

    async sendText(locator:Locator ,text:string) {
        await locator.fill(text)
    }

    async clickElement(locator:Locator) {
        await locator.click()
    }

}