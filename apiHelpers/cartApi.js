const{headers}=require('../config/headers');


                                                                                                                              
async function addItemToCart(apiContext,product){
    const response =  await apiContext.post('https://www.myntra.com/gateway/v1/cart/default/add',
        {
           headers,
           data:product

        }
    )
    
     
     console.log(response.status());
     const body =await response.json();
     return body.products[0].itemId;

}



async function cartSummary(apiContext){
    const response = await apiContext.get('https://www.myntra.com/gateway/v1/cart/default/summary');
    return await response.json();
    
}

async function removeItem(apiContext,itemId){
    const payload =[
        {
        itemId : itemId
        }
    ]
    const response3 =  await apiContext.put
    ('https://www.myntra.com/gateway/v1/cart/default/remove?unselected=true',
        {
           headers,
           data:payload

        }
    );
     console.log(response3.status());
     
     return response3
}

module.exports={
    
    addItemToCart,
    cartSummary,
    removeItem


}