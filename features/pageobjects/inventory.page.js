class InventoryPage {
    
    get productTitles() { return $$('.inventory_item_name'); }
    get detailTitle() { return $('.inventory_details_name'); }
    get detailPrice() { return $('.inventory_details_price'); }
    get btnAddToCart() { return $('#add-to-cart'); } 

    productByName(name) {
        return $(`//div[contains(@class, "inventory_item_name") and text()="${name}"]`);
    }

    async clickProduct(name) {
        await this.productByName(name).click();
    }

    
    get footer() { return $('footer'); }
    get twitterLink() { return $('a=Twitter'); }
    get facebookLink() { return $('a=Facebook'); }
    get linkedinLink() { return $('a=LinkedIn'); }
}

export default new InventoryPage();
