
import{test} from '@playwright/test';
import { LoginPage } from '../pages/Loginpage';

import { UserCrendentials } from '../test-data/UserCredentials';

UserCrendentials.forEach((user)=>{
    

test(`${user.username} Login`,async({page})=>{

const login=new LoginPage(page);

await login.openWebsite();

await login.login(user.username,user.password);

if(user.valid){

await login.verifyLogin();

}

else{

await login.verifyError();

}

});

});