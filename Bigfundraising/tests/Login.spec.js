const { test, expect } = require('@playwright/test');

test('Login', async ({ page }) => {
    
  await page.goto('https://bigfundraisingideas.com/');

  await page.click('//*[@id="block-useraccountmenu"]/ul/li/a');

  await page.fill('//*[@id="edit-name"]', 'Viknesh');

  await page.fill('//*[@id="edit-pass"]', '1234');

  await page.click('//*[@id="edit-submit"]'); // Submit the login form

 const alertText = await page.textContent('//*[@id="page"]/div[4]/aside/div[2]/div');
  console.log(alertText);

  // Verify that the alert text contains the expected message
  expect(alertText).toContain('The answer you entered for the CAPTCHA was not correct.');

})