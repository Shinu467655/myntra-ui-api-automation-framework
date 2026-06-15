const{test,expect}=require('@playwright/test')

test('Verification of search data',async({page})=>{
    await page.goto('https://www.myntra.com/');
    const searchBar = page.locator(".desktop-searchBar")
    await searchBar.click();
    await searchBar.type('wom', { delay: 100 });
    await expect(page.locator('.desktop-autoSuggest')).toBeVisible();



    const suggestions = page.locator('.desktop-suggestion');

    const count = await suggestions.count();
    expect(count).toBeGreaterThan(0);

   
    

});