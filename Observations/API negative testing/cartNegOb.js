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
    console.log({
       status: response.status(),
        count: body.count,
        message: body.cartMessage.message
      });
   




});
test('Negative test case for empty payload',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response =await addItemToCart(apiContext,product1);
     const body =await response.json()
      console.log({
        status: response.status(),
        body
      });


});

test('Negative test case for empty quantity',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response =await addItemToCart(apiContext,product2);
     const body =await response.json()
       console.log({
       status: response.status(),
        count: body.count,
        message: body.cartMessage.message
      });


});

test('Negative test case for one key quantity missing',async({page})=>{
    await page.goto('https://www.myntra.com/men-casual-shoes');
    const apiContext=page.context().request;
    const response =await addItemToCart(apiContext,product3);
     const body =await response.json()
      console.log({
        status: response.status(),
        body
      });


});