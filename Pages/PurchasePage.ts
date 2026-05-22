import { Page, expect } from '@playwright/test';
import HomePage from '../Pages/HomePage';  

export default class PurchasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async PurchaseItems() {
        const homePage = new HomePage(this.page);

        await this.page.getByRole('link', { name: 'Home (current)' }).click()
        await expect(this.page.locator('#tbodyid')).toBeVisible();
        await this.page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
        await expect(this.page.locator('div.description.description-tabs')).toBeVisible();
        await homePage.clickAddToCartAndHandleAlert()

        // 2. CRITICAL FIX: Navigate to the Cart page to access the checkout system
        await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
        
        // 3. Wait for the checkout table content to show up before clicking
        await this.page.waitForSelector('tr.success', { state: 'visible', timeout: 5000 });

        // 4. Now click "Place Order" safely
        await this.page.getByRole('button', { name: 'Place Order' }).click();

        await this.page.getByRole('textbox', { name: 'Total: 360 Name:' }).click();
        await this.page.getByRole('textbox', { name: 'Total: 360 Name:' }).fill('arun');
        await this.page.getByRole('textbox', { name: 'Country:' }).click();
        await this.page.getByRole('textbox', { name: 'Country:' }).fill('india');
        await this.page.getByRole('textbox', { name: 'Credit card:' }).click();
        await this.page.getByRole('textbox', { name: 'Credit card:' }).fill('00000');
        await this.page.getByRole('button', { name: 'Purchase' }).click();
        await this.page.getByRole('heading', { name: 'Thank you for your purchase!' }).click();
        await expect(this.page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();
        await expect(this.page.getByRole('button', { name: 'OK' })).toBeVisible();
        await this.page.getByRole('button', { name: 'OK' }).click();

        
    }
}
