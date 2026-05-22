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

        await this.page.getByRole('button', { name: 'Place Order' }).click()
        
    }
}
