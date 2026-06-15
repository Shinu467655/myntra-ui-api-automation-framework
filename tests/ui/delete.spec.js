const{test,expect}=require('@playwright/test')
const{selectProduct,selectSize,selectCart,selectGo,selectDelete, selectConfirm}=require('../../helpers/cart');

test('Validating deleting an item',async({page,context})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const pagePromise=context.waitForEvent('page');
    await selectProduct(page,19)
    const newPage =await pagePromise
    await selectSize(newPage,'8')
    await selectCart(newPage)
    await selectGo(newPage)
    await selectDelete(newPage)
    await selectConfirm(newPage)
});