import { Page, expect } from '@playwright/test';

export default class DeletePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async deleteAllCartItems(itemNames: string[]) {
        await this.page.getByRole('link', { name: 'Cart', exact: true }).click();

        await this.page.waitForSelector('tr.success', { state: 'visible', timeout: 10000 });

        for (const itemName of itemNames) {
            const itemRow = this.page.locator('tr.success').filter({ hasText: new RegExp(itemName, 'i') });
            
            await expect(itemRow).toBeVisible({ timeout: 10000 });
            await itemRow.locator('a:text("Delete")').click();
            
            // Wait for the row to disappear before handling the next item
            await expect(itemRow).toBeHidden({ timeout: 7000 });
        }
    }
}
