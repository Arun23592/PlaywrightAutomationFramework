import { test, Page, expect } from "@playwright/test";
import { loginPage } from "../../src/page/loginpage";


test('Valid login', async ({ page }) => {
    const loginp = new loginPage(page);

    await page.goto('https://www.saucedemo.com/');

    await loginp.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL('/inventory/');

    await page.context().storageState({
        path: 'playwright/.auth/admin.json'
    });

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    })

})
