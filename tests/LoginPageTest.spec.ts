import {test, expect} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";

test.describe("LoginPage", ()=>{
    test('Validate LoginPage', async ({page}) => {

        const loginPage = new LoginPage(page)
        await loginPage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        await loginPage.login('Admin', 'admin123')
    })

    test('Validate invalid LoginPage', async ({page}) => {

        const loginPage = new LoginPage(page)
        await loginPage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        await loginPage.login('Admin', 'admin123')
    })

})




