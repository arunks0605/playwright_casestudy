import { Page, Locator } from '@playwright/test';

export default class LoginPage {
    readonly page: Page
    readonly emailInp: Locator
    readonly pwdInp: Locator
    readonly loginBtn: Locator
    readonly signinBtn: Locator

     constructor(page: Page) {
            this.page = page
            this.emailInp = this.page.locator('#loginusername')
            this.pwdInp = this.page.locator('#loginpassword')
            this.loginBtn = this.page.getByRole('link', { name: 'Log in' })
            this.signinBtn = this.page.getByRole('button', { name: 'Log in' })
        }

        async loginIntoApp(strUser: string, strPwd: string) {
        await this.loginBtn.click()
        await this.emailInp.fill(strUser)
        await this.pwdInp.fill(strPwd)
        await this.signinBtn.click()
    }
}
