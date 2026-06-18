import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';


test('successful login', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    
    await loginPage.navigate();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
     );
     
     await expect(page).toHaveURL(/inventory/);
     await expect(await inventoryPage.getTitle()).toHaveText('Products');


});

test('Incorrect passord login', async ({ page }) => {
    
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    await loginPage.login(
        'standard_user',
        'wrongpassword'
     );
     
     await expect (await loginPage.getErrorMessage()).toBeVisible();
});

test('Locked out user', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    await loginPage.login(
        'locked_out_user',
        'secret_sauce'
     );

     await expect (await loginPage.getErrorMessage()).toBeVisible();
     await expect (await loginPage.getErrorMessage())
     .toContainText('Epic sadface: Sorry, this user has been locked out.');

});