const {test, expect} = require('@playwright/test');
const {selectBrand, selectGender,selectColor,selectDiscount} = require('../../helpers/filters');

test('Apply different filter',async({page})=>{
    await page.goto('https://www.myntra.com/');
    const searchBar= page.locator('.desktop-searchBar')
    await searchBar.fill('jeans');
    await searchBar.press('Enter');
    await selectBrand(page,'Roadster');
    await selectGender(page,'Men')
    await selectColor(page,'black')
    await selectDiscount(page,'20% and above')
    const productCount = await page.locator('.product-base').count();
    expect(productCount).toBeGreaterThan(0);



});

