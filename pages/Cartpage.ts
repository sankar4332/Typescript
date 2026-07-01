import{Page} from '@playwright/test';

export class Cartpage{

    constructor(private page:Page){}

    async openCart(){

        await this.page.click('.shopping_cart_link');

    }

    async checkout(){

        await this.page.click('#checkout');

    }  

}