const { test, expect } = require('@playwright/test');
import { Login } from '../helpers/DataFiles/Login';
import { captureScreenshot } from '../helpers/Screenshoot/Screenshoot.helper';

test('[Positive] Login page', async ({ browser }, testInfo) => {
    //Mengarahkan untuk menggunakan browser chrome
    const context = await browser.newContext();
    const page = await context.newPage();

    //Open browser dan mengarahkan ke URL
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    //Melakukan validasi title pada website
    console.log(await page.locator(".login-title").textContent());
    await expect(page.locator(".login-title")).toContainText("Log in");

    //Melakukan capture halaman login
    await captureScreenshot(page, testInfo, 'CaptureHalamanLogin', { fullPage: true });
})

test('[Negative] Login with blank credentials', async ({ browser }, testInfo) => {
    //Mengarahkan untuk menggunakan browser chrome
    const context = await browser.newContext();
    const page = await context.newPage();

    //Open browser dan mengarahkan ke URL
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    //Melakukan validasi title pada website
    console.log(await page.locator(".login-title").textContent());
    await expect(page.locator(".login-title")).toContainText("Log in");

    //Melakukan click pada button login tanpa mengisi username dan password
    await page.locator("#login").click();

    //Melakukan validasi error message pada textboxt email
    await expect(page.locator('.invalid-feedback').filter({ hasText: 'Email is required' })).toBeVisible();

    //Melakukan validasi error message pada textbox password
    await expect(page.locator('.invalid-feedback').filter({ hasText: 'Password is required' })).toBeVisible();

    //Melakukan capture error message ketika login tanpa mengisi username dan password
    await captureScreenshot(page, testInfo, 'loginWithoutCredentials', { fullPage: true });
})

test('[Negative] Login with wrong password', async ({ browser }, testInfo) => {
    //Mengarahkan untuk menggunakan browser chrome
    const context = await browser.newContext();
    const page = await context.newPage();

    //Open browser dan mengarahkan ke URL
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    //Melakukan validasi title pada website
    console.log(await page.locator(".login-title").textContent());
    await expect(page.locator(".login-title")).toContainText("Log in");

    //Melakukan input username, dengan locator css
    await page.locator("#userEmail").fill(Login[0].email);

    //Melakukan input password, dengan locator css
    await page.locator("#userPassword").fill(Login[0].password);

    //Melakukan click pada button login tanpa mengisi username dan password
    await page.locator("#login").click();

    //Melakukan validasi error message pada textbox password
    const loginErrorToast = page.getByRole('alert').filter({ hasText: 'Incorrect email or password' });
    await expect(loginErrorToast).toBeVisible();
    
    //Melakukan capture error message ketika login dengan credential yang salah
    await captureScreenshot(page, testInfo, 'loginWithInvalidCredentials', { fullPage: true });
})

test('[Positive] Login with valid credentials', async ({ browser }, testInfo) => {
    //Mengarahkan untuk menggunakan browser chrome
    const context = await browser.newContext();
    const page = await context.newPage();

    //Open browser dan mengarahkan ke URL
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    //Melakukan validasi title pada website
    console.log(await page.locator(".login-title").textContent());
    await expect(page.locator(".login-title")).toContainText("Log in");

    //Melakukan capture halaman login
    await captureScreenshot(page, testInfo, 'CaptureHalamanLogin.png', { fullPage: true });

    //Melakukan input username, dengan locator css
    await page.locator("#userEmail").fill(Login[1].email);

    //Melakukan input password, dengan locator css
    await page.locator("#userPassword").fill(Login[1].password);

    //Melakukan click pada button login tanpa mengisi username dan password
    await page.locator("#login").click();

    //Melakukan validasi title pada website
    const homeButton = page.locator('button.btn.btn-custom').filter({ hasText: 'HOME' });
    console.log(await homeButton.textContent());
    await expect(homeButton).toContainText('HOME');

    //Melakukan capture halaman login
    await captureScreenshot(page, testInfo, 'CaptureHalamanLogin.png', { fullPage: true });
})