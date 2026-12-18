import { test, expect, Page } from "@playwright/test";


test('Multiple window Handle', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/windows');


    const [newPage] = await Promise.all([

        page.context().waitForEvent('page'),
        page.getByRole('link', { name: 'Click Here' }).click()
    ]);

    await newPage.waitForLoadState();


    // const newPagePromise = await page.context().waitForEvent('page');

    // await page.getByRole('link', { name: 'Click Here' }).click();

    // const newPage = await newPagePromise;

    await expect(newPage).toHaveTitle('/Example of a new window/');






})