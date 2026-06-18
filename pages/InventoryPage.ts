import { Page } from '@playwright/test';

export  class InventoryPage{

    constructor(private page: Page){}

    async getTitle(){
        return this.page.locator('.title');
    }
}