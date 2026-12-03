import { test, expect } from "@playwright/test";

test('Network Handling', async ({ page }) => {
    await page.route('**/api/users', async route => {
        console.log("req", route.request().method());

        const headers = {
            ...route.request().headers(),
            'x-test': 'true'
        }

        await route.continue({ headers });
    })
})