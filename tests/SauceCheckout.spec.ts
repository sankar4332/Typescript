import {test} from "@playwright/test";
import { LoginPage } from "../pages/Loginpage";
import { ProductPage } from "../pages/productpage";
import { Cartpage } from "../pages/Cartpage";
import { CheckoutPage } from "../pages/CheckoutPage";


test('Complete Product Order',async({page})=>{

const login=new LoginPage(page);

const product=new ProductPage(page);

const cart=new Cartpage(page);

const checkout=new CheckoutPage(page);

await login.openWebsite();

await login.login('standard_user','secret_sauce');

await product.addProduct();

await cart.openCart();

await cart.checkout();

await checkout.enterDetails();

await checkout.continue();

await checkout.finish();

await checkout.verifyOrder();

});