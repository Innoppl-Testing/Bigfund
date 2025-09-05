const { test, expect } = require('@playwright/test');

test('Category', async ({ page }) => {
    // Navigate to the homepage
    await page.goto('https://bigfundraisingideas.com/'); 

    await page.hover('//*[@id="megamenu-item--menu-link-content-de8557b1-bf67-4d46-8939-9cfbfe3f367f"]/a');

    await page.click('//*[@id="megamenu-item--menu-link-content-cc358b1a-0bd3-4ee2-9629-33d3d80879fe"]/a');
    
    await page.click('//*[@id="continue-shopping-4"]/div[4]/a');
    
    const heading = await page.textContent('//*[@id="taxonomy-term-119"]/div/div[3]/h2');
    expect(heading).toContain('Popcorn Fundraiser for Schools');
    console.log(heading);    


    const product = await page.$$("//div[@class='view-content row']//div//a");
    
    for (const item of product) 
    {
        const text = await item.textContent();
        console.log(text);
    }
});