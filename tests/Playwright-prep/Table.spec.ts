import { test, expect } from "@playwright/test";


test('Validate table', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dynamic-table');


    const rows = await page.locator('table tbody tr');

    const count = await rows.count();


    for (let i = 0; i < count; i++) {
        const row = rows.nth(i);

        const text = await row.innerText();

        console.log(text);
    }
});