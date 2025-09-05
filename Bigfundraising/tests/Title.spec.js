const { test, expect } = require('@playwright/test');

test('Homepage title', async ({ page }) => {
  await page.goto('https://bigfundraisingideas.com/');

const pageTitle = await page.title();
console.log(pageTitle);
});
