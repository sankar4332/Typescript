
import { Page, expect } from '@playwright/test';

export class CheckoutPage{

constructor(private page:Page){}

async enterDetails(){

await this.page.fill('#first-name','Nainar');

await this.page.fill('#last-name','Sankar');

await this.page.fill('#postal-code','6000032');

}

async continue(){

await this.page.click('#continue');

}

async finish(){

await this.page.click('#finish');

}

async verifyOrder(){

await expect(this.page.locator('.complete-header'))
.toContainText('Thank you for your order!');

}

}