const{headers}=require('../config/headers');


                                                                                                                              
async function addItemToCart(apiContext,product){
    const response =  await apiContext.post
    ('https://www.myntra.com/gateway/v1/cart/default/add',
        {
           headers,
           data:product

        }
    );
     
   return response
}
async function cartSummary(apiContext){
    const response = await apiContext.get('https://www.myntra.com/gateway/v1/cart/default/summary');
    return await response.json();
    
}


module.exports={
    
    addItemToCart,
    cartSummary

    


}