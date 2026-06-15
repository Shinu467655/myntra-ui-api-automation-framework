async function selectProduct(page,index){
    const products=page.locator('.product-base');
    await products.nth(index).click();
}

async function selectSize(page,size){

    const sizebutton = page
          .locator('button')
          .filter({
            hasText:new RegExp(`^${size}$`,'i')
        })
        await sizebutton.click();
    }
        
async function selectCart(page) {
    const addToBagButton = page
          .locator('text= ADD TO BAG')

    await addToBagButton.click();
}
async function selectGo(page){
    const goToBagButton =page
        .locator('text= GO TO BAG')
    await goToBagButton.click();
}

async function selectDelete(page){
    const goToRemoveButton=page
          .locator('.inlinebuttonV2-base-actionButton.bulkActionStrip-desktopBulkRemove')
          .filter({hasText:/REMOVE/i})
    await goToRemoveButton.click();
}
async function selectConfirm(page){
    const confirmButton=page
          .locator('.inlinebuttonV2-base-action.confirmOrCancelModal-buttonClass')
          .filter({hasText:/REMOVE/i})
    await confirmButton.click();
}
    

module.exports = {
    selectProduct,
    selectSize,
    selectCart,
    selectGo,
    selectDelete,
    selectConfirm

};