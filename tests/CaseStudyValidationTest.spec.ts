import { test, Page } from '@playwright/test';
import HomePage from '../Pages/HomePage';   
import DeletePage from '../Pages/DeletePage';
import PurchasePage from '../Pages/PurchasePage';
import { phones } from '../testData/demoblaze.json' with { type: 'json' };

test.describe('Assignment Shopping Tests', () => {
    test.describe.configure({ mode: 'serial' });

    let sharedPage: Page;

    test.beforeAll(async ({ browser }) => {
        // Storage state automatically pre-authenticates this specific context
        const context = await browser.newContext();
        sharedPage = await context.newPage();
        await sharedPage.goto('https://demoblaze.com');
    });

    phones.forEach((phoneSet, index) => {
        
        test(`Login into app and add to cart`, async () => {
            const homePage = new HomePage(sharedPage);
            await homePage.addPhonesToCartAndVerify(
                phoneSet.phone_samusung,
                phoneSet.phone_nokia,
                phoneSet.phone_nexus
            );
        });

        test(`View cart and delete item`, async () => {
            const deletePage = new DeletePage(sharedPage);            
            await deletePage.deleteAllCartItems([
                phoneSet.phone_samusung,
                phoneSet.phone_nokia,
                phoneSet.phone_nexus
            ]);
        });

        test(`Purchase item`, async () => {
            const purchasePage = new PurchasePage(sharedPage);
            await purchasePage.PurchaseItems()            
        });



    });

    test.afterAll(async () => {
        await sharedPage.close();
    });
});
