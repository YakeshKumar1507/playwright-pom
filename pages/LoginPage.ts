import {Page, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";

export class LoginPage extends BasePage {
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);
        this.username = page.locator('//input[@name=\'username\']');
        this.password = page.locator('//input[@name=\'password\']');
        this.loginButton = page.locator('//button[@type=\'submit\']');
    }

    async login(userText: string, passText: string) {
        await this.sendText(this.username, userText);
        await this.sendText(this.password, passText);
        await this.clickElement(this.loginButton)
    }
}