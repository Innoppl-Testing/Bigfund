const { test, expect } = require('@playwright/test');

test('Category', async ({ page }) => {
    // Navigate to the homepage
    await page.goto('https://bigfundraisingideas.com/'); 

    await page.hover('//*[@id="megamenu-item--menu-link-content-de8557b1-bf67-4d46-8939-9cfbfe3f367f"]/a');

    await page.click('//*[@id="megamenu-item--menu-link-content-cc358b1a-0bd3-4ee2-9629-33d3d80879fe"]/a');
    
    await page.click('//*[@id="continue-shopping-4"]/div[4]/a');

    await page.click('//*[@id="taxonomy-term-119"]/div/div[4]/div[2]/div[2]/div/div/div/div/div[2]');

    const ProductHeading = await page.textContent('//*[@id="block-bigfundraising-content"]/div/article/div/div[2]/div[1]/div[2]/div[1]/div/span');
    expect(ProductHeading).toContain('$2 Spicy & Sweet Popcorn');
    console.log(ProductHeading);

    await page.locator("//*[@id='edit-submit--2']");
   
    await page.isVisible('//*[@id="faq-section"]/div/div');

    const RelatedProducts = await page.textContent('//*[@id="block-bigfundraising-content"]/div/article/div/div[9]/div/div[2]/h2');
    expect(RelatedProducts).toContain('Related Fundraisers');
    console.log(RelatedProducts);
});