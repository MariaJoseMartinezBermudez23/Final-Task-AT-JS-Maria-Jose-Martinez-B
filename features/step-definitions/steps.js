import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js'; // Importamos el nuevo


Given('I am on the login page', async () => {
    await LoginPage.open(); 
});

When('I enter the username {string} and the password {string}', async (username, password) => {
    await LoginPage.inputUsername.setValue(username);
    await LoginPage.inputPassword.setValue(password);
});

When('I click the login button', async () => {
    await LoginPage.btnLogin.click();
});

Then('I should be redirected to the inventory page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
});

When('I click on the product {string}', async (productName) => {
    console.log(`--- Verificando producto: ${productName} ---`);
    const element = await InventoryPage.productByName(productName);
    
    await element.waitForClickable({ timeout: 5000 });
    await element.click();
});

Then('I should see the product title {string}', async (expectedTitle) => {
    const title = await InventoryPage.detailTitle.getText();
    await expect(title.trim()).toEqual(expectedTitle);
});

Then('I add the product to the cart', async () => {
    await InventoryPage.btnAddToCart.waitForClickable();
    await InventoryPage.btnAddToCart.click();
});

Then('I should scroll to the footer', async () => {
    const footerElement = await InventoryPage.footer;
    await footerElement.waitForDisplayed({ timeout: 5000 }); 
    await footerElement.scrollIntoView();
});


Then('I should see social media links', async () => {
   
    await expect(InventoryPage.twitterLink).toBeExisting();
    await expect(InventoryPage.facebookLink).toBeExisting();
    await expect(InventoryPage.linkedinLink).toBeExisting();

    await expect(InventoryPage.twitterLink).toHaveLink(expect.stringContaining('twitter.com'));
    await expect(InventoryPage.facebookLink).toHaveLink(expect.stringContaining('facebook.com'));
    await expect(InventoryPage.linkedinLink).toHaveLink(expect.stringContaining('linkedin.com'));
});