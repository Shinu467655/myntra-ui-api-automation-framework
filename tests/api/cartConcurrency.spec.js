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
    let successFound = false;
    let incrementFound = false;
    for(const response of responses){
        expect(response.status()).toBe(200);

        const body = await response.json();
        if(
            body.cartMessage?.message ===
            'PRODUCT_GOT_ADDED_SUCCESSFULLY'
        ){
          successFound = true;  
        }
        if(
            body.cartMessage?.message ===
            'INCREASED_QUANTITY_IN_CART'
        ){
          incrementFound = true;  
        }
    };
      expect(successFound).toBeTruthy();
      expect(incrementFound).toBeTruthy();


      const summary= await cartSummary(apiContext); 
      expect(summary.count).toBeGreaterThan(1);

      

});