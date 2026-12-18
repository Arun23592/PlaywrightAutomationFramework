import { test, expect } from "@playwright/test";


test('File uplaod', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/upload');


    const filechooserPromise = page.waitForEvent('filechooser');

    await page.getByTestId('file-input').click();

    const fileChooser = await filechooserPromise;

    await fileChooser.setFiles('/Users/arunsubramani/PlaywrightAutomationFramework/tests-examples/test-data.txt');

    await page.getByRole('button', { name: 'Upload' }).click();

    console.log("File uploaded successfully");
})