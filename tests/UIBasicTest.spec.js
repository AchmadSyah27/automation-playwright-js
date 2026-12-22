const { test, expect } = require('@playwright/test');

test('Test Menggunakan Browser Playwright', async ({ browser }) => {
    //Mengarahkan untuk menggunakan browser chrome
    const context = await browser.newContext();
    const page = await context.newPage();

    //Membuat variable locator
    const userName = page.locator("#username");
    const btn_signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/');
     //Melakukan validasi title pada website
    console.log(await page.title());
    // await expect(page).toHaveTitle("Google");

    //Melakukan input username, dengan locator css
    await userName.fill("rahulshetty");
    //Melakukan input password, dengan locator css
    await page.locator("[type=password]").fill("Learning@830$3mK2");
    //Melakukan click pada button sign in, dengan locator css
    await btn_signIn.click();
    //Menampilkan error message, dengan locator css
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    //Menghapus inputan user dan mengulang dengan mengisi username yang benar
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await btn_signIn.click();
    //Melakukan validasi title pada website dengan menggunakan expect first untuk produk pertama
    //Menggunakan nth(1) pada produk katalog yang ke dua
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    //Mengambil semua title yang ada pada katalog produk dengan menggunakan allTextContents()
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});

// test('First test', async ({ page }) => {
//     //Code tanpa menggunakan pemanggilan browser
//     await page.goto("https://google.com/");
//     //Melakukan validasi title pada website
//     console.log(await page.title());
//     await expect(page).toHaveTitle("Google");

//     //Melakukan input username, dengan locator css
//     await page.locator("#username").fill("rahulshetty");
//     //Melakukan input password, dengan locator css
//     await page.locator("[type=password]").fill("learning");
//     //Melakukan click pada button sign in, dengan locator css
//     await page.locator("#signInBtn").click();
//     //Menampilkan error message, dengan locator css
//     console.log(await page.locator("[style*='block']").textContent());
// });