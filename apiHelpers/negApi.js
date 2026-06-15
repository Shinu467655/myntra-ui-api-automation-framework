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



module.exports={
    
    addItemToCart
    


}