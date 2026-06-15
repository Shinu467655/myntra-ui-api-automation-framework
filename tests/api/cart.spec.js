const{test,expect}=require('@playwright/test');
const{product}= require('../../testData/products');
const{addItemToCart, cartSummary,removeItem}=require('../../apiHelpers/cartAPI');




test('Add an item to the cart',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const itemId = await addItemToCart(apiContext,product);
    const cartAfterAdd= await cartSummary(apiContext);
    expect(cartAfterAdd.count).toBe(1);
    await removeItem(apiContext,itemId);
    const cartAfterRemove= await cartSummary(apiContext);
    expect(cartAfterRemove.count).toBe(0);





    


});