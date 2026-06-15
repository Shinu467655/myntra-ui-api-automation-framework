const{test,expect}=require('@playwright/test');
const{selectProduct,selectSize,selectCart, selectGo}=require('../../helpers/cart');

test('Adding item to the cart',async({page,context})=>{
    await page.goto('https://www.myntra.com/men-casual-shirts');
    const pagePromise= context.waitForEvent('page')
    await selectProduct(page,2);
    const newPage =await pagePromise
    await selectSize(newPage,"40");
    await selectCart(newPage);
    await expect(newPage.locator('text=GO TO BAG')).toBeVisible();

});
