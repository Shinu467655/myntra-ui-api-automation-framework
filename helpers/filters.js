async function selectBrand(page,brandName){
    const brandFilter= page
         .locator('.brand-list .vertical-filters-label')
         .filter({
             hasText : new RegExp(brandName,'i')
         });
    await brandFilter.scrollIntoViewIfNeeded();
    await brandFilter.click();
}
async function selectGender(page,genderName){

    const genderFilter = page
          .locator('.gender-list .gender-label')
          .filter(
            {hasText:new RegExp(`^${genderName}$`,'i')
        });
        await genderFilter.click();


}
async function selectColor(page,colorName){
    const colorFilter= page
         .locator('.colour-listItem')
         .filter({
            has: page.locator(`[data-colorhex="${colorName.toLowerCase()}"]`)

         });
    await colorFilter.scrollIntoViewIfNeeded();
    await colorFilter.click();
}
async function selectDiscount(page,discountName){

    const discountFilter = page
          .locator('.discount-list .vertical-filters-label')
          .filter(
           { hasText : new RegExp(discountName,'i')}
        );
        await discountFilter.click();
    }





module.exports = {
    selectBrand,
    selectGender,
    selectColor,
    selectDiscount
};