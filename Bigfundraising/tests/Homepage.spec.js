const { test, expect } = require('@playwright/test');

test('Homepage Validation', async ({ page }) => {
    // Navigate to the homepage
    await page.goto('https://bigfundraisingideas.com/'); 
     // Verify the logo is present
    const logo = await page.isVisible('//*[@id="block-bigfundraising-branding"]/div');
    expect(logo).toBe(true);

    const button = await page.isVisible('//*[@id="block-bigfundraising-content"]/div/article/div/div[3]/div/div[1]/div/div/div/div/a');
    expect(button).toBe(true);

    const heading = await page.textContent('//*[@id="block-bigfundraising-content"]/div/article/div/div[6]/div/div/div');
    expect(heading).toContain('Our Top Fundraising Categories');
    console.log(heading);

    const button1 = await page.isVisible('//*[@id="test1-tab-1-name"]/div/div[2]/div/a');
    expect(button1).toBe(true);

    const heading1 = await page.textContent('//*[@id="block-bigfundraising-content"]/div/article/div/div[14]/div/div/h2');
    expect(heading1).toContain('Frequently Asked Questions');
    console.log(heading1);

    
});