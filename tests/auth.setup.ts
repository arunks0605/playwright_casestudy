import LoginPage from '../Pages/LoginPage';
//import { test as setup } from '@playwright/test';
import { test as setup, expect } from '@playwright/test'; 

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    await page.goto('https://demoblaze.com/');
    const loginPage = new LoginPage(page);
    await loginPage.loginIntoApp('arunks', 'Test1234');

    await expect(page.locator('a#nameofuser')).toHaveText('Welcome arunks', { timeout: 10000 });
    
    await page.context().storageState({ path: authFile });
});