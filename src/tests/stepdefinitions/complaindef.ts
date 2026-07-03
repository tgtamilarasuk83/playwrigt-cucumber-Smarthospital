import {Given , When , Then} from '@cucumber/cucumber';
// import {Browser, Page,chromium,expect} from "@playwright/test"
// import { pagefixture } from '../../hooks/basefixture';
import { expect } from "@playwright/test";
import{ CustomWorld} from '../../hooks/world'



Given('the user is on the home page', async function (this:CustomWorld) {
   await this.page.goto("https://demo.smart-hospital.in/");
 
});

When('the user clicks on complaint', async function (this:CustomWorld) {
   await this.page.locator("//a[normalize-space()='Complain']").click()

});

When('the user enters complaint details {string} {string} {string} {string}', async function (this:CustomWorld, name: string,email: string,contact: string,
    description: string) {


   await this.page.locator("//input[@id='name']").fill(name);
   await this.page.locator("//input[@id='email']").fill(email);
   await this.page.locator("//input[@id='contact']").fill(contact);
   await this.page.locator("//textarea[@id='description']").fill(description);
   
    
  
});

When('the user clicks submit button', async function (this:CustomWorld) {
    await this.page.locator("//input[@name='submit']").click()
 
});

Then('the complaint should be submitted successfully', async function (this:CustomWorld) {
    await expect(await this.page.locator("//div[@class='alert alert-success']")).toBeVisible()
  
});

Then('an error message should be displayed', async function (this:CustomWorld) {
      await expect(await this.page.locator("//div[@class='col-md-12 alert alert-danger']")).toBeVisible()
});