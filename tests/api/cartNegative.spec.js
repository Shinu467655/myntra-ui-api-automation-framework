const{test,expect}=require('@playwright/test');
const{product}= require('../../testData/productsInvalid');
const{product1}= require('../../testData/productEm');
const{product2}= require('../../testData/productM');
const{product3}= require('../../testData/productOm');



const{addItemToCart}= require('../../apiHelpers/negAPI');

test('Negative test case for invalid product',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response=await addItemToCart(apiContext,product);
    const body =await response.json()
    expect(response.status()).toBe(200);
    expect(body.count).toBe(0);
    expect(body.cartMessage.message).toBe('PRODUCT_GOT_ADDED_SUCCESSFULLY');
    expect(body.cartMessage.messageType).toBe('ADD_TO_CART');





});
test('Negative test case for empty payload',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response =await addItemToCart(apiContext,product1);
     const body =await response.json()
     expect(response.status()).toBe(400);
     expect(body.code).toBe(1001);
     expect(body.message).toBe('Invalid input');


});

test('Negative test case for empty quantity',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response =await addItemToCart(apiContext,product2);
    const body =await response.json()

    expect(response.status()).toBe(200);
    expect(body.count).toBe(0);
    expect(body.cartMessage.message).toBe('PRODUCT_GOT_ADDED_SUCCESSFULLY');
    expect(body.cartMessage.messageType).toBe('ADD_TO_CART');
   



      
      });



test('Negative test case for one key quantity missing',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response =await addItemToCart(apiContext,product3);
     const body =await response.json()
      expect(response.status()).toBe(400);
      expect(body.code).toBe(1001);
      expect(body.message).toBe('Invalid input');


});