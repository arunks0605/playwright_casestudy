import { Page, Locator, expect } from '@playwright/test';

export default class HomePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async clickAddToCartAndHandleAlert() {
        this.page.once('dialog', async (PromptAlert) => {
            const alertText = PromptAlert.message();
            expect(alertText).toBe('Product added.');
            await PromptAlert.accept();
        });

        await this.page.getByRole('link', { name: 'Add to cart' }).click();
        
        await this.page.waitForTimeout(1000);
    }

    async addPhonesToCartAndVerify(phoneSamsung: string, phoneNokia: string, phoneNexus: string) {
        await expect(this.page.locator('#tbodyid')).toBeVisible();
        await this.page.getByRole('link', { name: phoneSamsung }).click();
        await expect(this.page.locator('div.description.description-tabs')).toBeVisible();
        await this.clickAddToCartAndHandleAlert();

        await this.page.getByRole('link', { name: 'Home (current)' }).click();
        await expect(this.page.locator('#tbodyid')).toBeVisible();
        await this.page.getByRole('link', { name: phoneNokia }).click();
        await expect(this.page.locator('div.description.description-tabs')).toBeVisible();
        await this.clickAddToCartAndHandleAlert();

        await this.page.getByRole('link', { name: 'Home (current)' }).click();
        await expect(this.page.locator('#tbodyid')).toBeVisible();
        await this.page.getByRole('link', { name: phoneNexus }).click();
        await expect(this.page.locator('div.description.description-tabs')).toBeVisible();
        await this.clickAddToCartAndHandleAlert();
    }
}
