const {test, expect} = require("@playwright/test");

test('Playwright Special Locators',async({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Test123");
    await page.getByRole("button", {name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    //Membuat assertion, ini contoh menggunakan timeout dengan value property-nya
    expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10_000});

    await page.getByRole("link", {name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: "Nokia Edge"}).getByRole("button").click();
})