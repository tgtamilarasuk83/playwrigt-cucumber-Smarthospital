
 import { Before, After ,Status,setDefaultTimeout } from "@cucumber/cucumber";
// import { Browser, Page, chromium ,expect } from "@playwright/test";
// import { pagefixture } from "./basefixture";
import { chromium } from "@playwright/test";

import{ CustomWorld} from '../hooks/world'

setDefaultTimeout(60 * 1000);

// let browser:Browser

// Before(async function () {
//     browser = await chromium.launch({
//         headless: true
        
//     })

//     const context = await browser.newContext();
//     const page = await context.newPage();
//     pagefixture.page = page;
    
// })


// After(async function()  {
//    await  pagefixture.page.close()
//    await  browser.close()  
// })


Before(async function () {
    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
     this.page.setDefaultTimeout(60000);
})






After(async function (this: CustomWorld, { pickle, result }) {
  if (result?.status == Status.FAILED) {
    const img = await this.page.screenshot({
      path: `test-results/screenshots/${pickle.name}.png`,
      type: "png",
    });

    await this.attach(img, "image/png");
  }

      await this.page.close();
    await this.context.close();
    await this.browser.close();
});


// After(async function (this: CustomWorld,{pickle,result}) {
// if(result?.status == Status.FAILED){
//     const  img = await this.page.screenshot({
//         path: '../../test-results/screenshot/${pickle.name}.png',type:"png"
//         await this.attach(img , "image/png")
        
//     })
    
// }


// });