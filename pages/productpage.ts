import { Page } from '@playwright/test';

export class ProductPage{

    constructor(private page:Page){}

    async addProduct(){

        await this.page.click('#add-to-cart-sauce-labs-backpack');

    }
}