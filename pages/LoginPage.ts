import { Page } from '@playwright/test';

export class LoginPage{

    readonly usernameInput;
    readonly passwordInput;
    readonly loginButton;
    readonly errorMessage;
    
    constructor(private page: Page) {

        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async navigate() {
        await this.page.goto('https://www.saucedemo.com');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill (username);

        await this.passwordInput.fill (password);

        await this.loginButton.click();
    }

    async getErrorMessage() {
        return this.errorMessage;
      }
}