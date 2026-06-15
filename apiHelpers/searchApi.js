const{headers}=require('../config/headers');

async function searchAnItem(apicontext,q){
    const response = await apicontext.get('https://www.myntra.com/gateway/v1/search/autosuggest',
   { 
    headers,
    params :{
        q:q
    }
   

   } 
)
 return response
};

module.exports={
    
    searchAnItem
   


}

