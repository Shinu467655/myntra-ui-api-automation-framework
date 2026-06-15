const{test,expect}=require('@playwright/test')
const{selectProduct,selectSize,selectCart,selectGo} = require('../../helpers/cart');

test('Validating and reloading item in cart',async({page,context})=>{
    await page.goto('https://www.myntra.com/ethnic-tops');
    const pagePromise= context.waitForEvent('page')
    await selectProduct(page,2);
    const newPage=await pagePromise
    await selectSize(newPage,'S')
    await selectCart(newPage)
    await selectGo(newPage)
    const cartItems = newPage.locator('.itemContainer'); // adjust locator

    const before = await cartItems.count();
    await newPage.reload();
    const after = await cartItems.count();
    expect(after).toBe(before);








    

}

)