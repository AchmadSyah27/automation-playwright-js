const {test, expect} = require("@playwright/test");
const { text } = require("node:stream/consumers");

test("[Positive] Get list all products", async ({browser}) => {
    const page = await browser.newPage();
    await page.goto("https://www.rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    //await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator((".card-body b")).allTextContents();
    console.log(titles);
})

test("[Positive] UI Control", async ({browser}) => {
    const page = await browser.newPage();
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("#username");
    const singIn = page.locator("#signInBtn");
    const documentLink = page.locator("[href*='documents-request']");
    //Cara meng-handle dropdown
    const dropDown = page.locator("select.form-control");
    dropDown.selectOption("consult");

    //Memastikan dengan mem-validasi radio button yang dipilih sudah Terpilih
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    expect(page.locator(".radiotextsty").last()).toBeChecked();

    //Memastikan terms yang sudah di checklist menjadi uncheck
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    await expect(page.locator("#terms")).not.toBeChecked();

    //Memastikan menggunakan attribute
    await expect(documentLink).toHaveAttribute("class", "blinkingText");

    //pause digunakan hanya untuk melihat proses select dropdown
    //await page.pause();
})

test("[Positive] Handle multiple windows", async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    
    //Promise.all digunakan untuk menunggu beberapa event secara bersamaan, 
    //dalam hal ini menunggu tab baru terbuka dan melakukan click pada link yang membuka tab baru
    const [newPage] = await Promise.all(
    //Command dibawah bertugas sebagai listener untuk menunggu tab baru terbuka
    [context.waitForEvent('page'),
    //Melakukan click pada link yang akan membuka tab baru
    documentLink.click(),
    ])

    //Sekarang sudah aktif pada tab baru
    //dilanjutkan dengan melakukan validasi pada tab baru
    const newText = await newPage.locator(".red").textContent();
    console.log(newText);
    //Lanjut melakukan substring text pada halaman tab baru
    const arrText = newText.split("@")
    const domain =arrText[1].split(" ")[0];
    console.log(domain);
    //Sehabis di substring, input username di tab parent-nya
    await page.locator("#username").fill(domain);
    //tetapi di log terminal tidak terbaca inputan di textbox username
    console.log(await page.locator("#username").textContent());
    //kalau ingin terbaca di log terminal, gunakan command dibawah ini
    console.log(await page.locator("#username").inputValue());
    await page.pause();


    //kalau ingin kembali ke tab sebelumnya
    //disini saya memvalidasi dengan element yang ada di halaman sebelumnya
    const prevPage = await page.locator("[href*='documents-request']");
    console.log(prevPage);

})

test.only("[Positive] E2E Order item", async ({page}) => {
    await page.goto("https://www.rahulshettyacademy.com/client");
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    const email = "andrian.soedjadi18@gmail.com";
    await page.locator("#userEmail").fill("andrian.soedjadi18@gmail.com");
    await page.locator("#userPassword").fill("Qwerty999!");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator((".card-body b")).allTextContents();
    console.log(titles);
    //Memastikan produk apa saja yang tampil pada halaman katalog
    const count = await products.count();
    for(let i=0; i<count; ++i){
        if(await products.nth(i).locator("b").textContent() === productName){
            //Menambahkan produk ke keranjang belanja
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    //Melakukan click pada icon cart
    await page.locator("[routerlink*='cart']").click();
    //Menunggu produk yang ditambahkan tampil di halaman cart
    await page.locator("div li").first().waitFor();
    //Memastikan produk yang ditambahkan ke cart sesuai dengan produk yang dipilih sebelumnya
    const addProd = await page.locator("h3:has-text('ZARA COAT3')")
    expect(addProd).toBeTruthy();
    //Melakukan click pada button checkout
    await page.locator("text=Checkout").click();
    //Melakukan input pada textbox country
    await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:200});
    //Menunggu dropdown country tampil
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    //Menghitung jumlah country yang tampil pada dropdown
    const optionCount = await dropdown.locator("button").count();
    //Melakukan perulangan untuk memilih country Indonesia
    for(let i=0; i<optionCount; ++i){
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " Indonesia"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    //Memastikan halaman pembayaran tampil
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    //Melakukan click pada button place holder untuk submit payment
    await page.locator(".action__submit").click();
    //Memastikan thank you page tampil
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    //Melakukan ambil text dan menampilkan order-id ke dalam terminal
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    //Melakukan click pada menu Orders
    await page.locator("[routerlink*='myorders']").first().click();
    //Memastikan list order tampil
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    //Melakukan perulangan untuk mengecek order id sudah tampil di halaman order history
    for(let i = 0; i < await rows.count(); ++i){
        //Menambahkan kondisi ketika order id cocok, maka click button view
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    //Melakukan validasi pada halaman order summary berdasarkan order id
    const orderIdDetails = await page.locator(".col-text").textContent()
    expect(orderId.includes(orderIdDetails)).toBeTruthy();


});