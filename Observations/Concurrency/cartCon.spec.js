
const{test,expect}=require('@playwright/test');
const{product}=require('../../testData/products');
const {addItemToCart,cartSummary } = require('../../apiHelpers/cartApiId');


test('Concurency test case',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext = page.context().request;
    const responses =await Promise.all([
        addItemToCart(apiContext,product),
        addItemToCart(apiContext,product),
        addItemToCart(apiContext,product),
        addItemToCart(apiContext,product),
        addItemToCart(apiContext,product)
 ]);
    for(const response of responses){
        const body = await response.json();
        console.log({
            status : response.status(),
            count:body.count,
            message:body.cartMessage?.message
            
        });
    }
      const summary= await cartSummary(apiContext); 
      console.log(summary)

});



