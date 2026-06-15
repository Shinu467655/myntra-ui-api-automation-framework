
const{test,expect}=require('@playwright/test');
const{searchAnItem}=require('../../apiHelpers/searchApi');

test('Validate the search suggestions',async({page})=>{
    await page.goto('https://www.myntra.com/');
    const apiContext=page.context().request;
    const searchBar =page.locator(".desktop-searchBar");
    await searchBar.click();
    await searchBar.type('wom',{delay:100});
    const q = await searchBar.inputValue();
    const response=await searchAnItem(apiContext,q);
    console.log(response.status());
    console.log(response.url());

    const body = await response.json();
    expect(body.groupsCount).toBeGreaterThan(0);
    expect(body.totalCount).toBeGreaterThan(0);
    expect(body.groups[0].entries.length).toBeGreaterThan(0);



});
