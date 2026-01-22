import { expect } from '@wdio/globals'

describe('Automation Exercise Functional Tests', () => {

    it('should sign up with valid data', async () => {
        it('should sign up with valid data', async () => {
        await browser.url('https://automationexercise.com/login');

        const nameInput = await $('[data-qa="signup-name"]');
        await nameInput.waitForExist({ timeout: 20000 });
        await nameInput.setValue('TestUser');
        await $('[data-qa="signup-email"]').setValue(`tester${Date.now()}@mail.com`);
        
        const signupBtn = await $('button[data-qa="signup-button"]');
        await browser.execute((el) => el.click(), signupBtn);

        const passwordField = await $('#password');
        await passwordField.waitForExist({ timeout: 20000 });

        const genderRadio = await $('#id_gender1');
        await browser.execute((el) => el.click(), genderRadio);
        await passwordField.setValue('Password123!');

        const days = await $('#days');
        await days.scrollIntoView({ block: 'center' });
        await days.selectByAttribute('value', '1');

        await $('#months').selectByAttribute('value', '1');
        await $('#years').selectByAttribute('value', '2000');
        await $('[data-qa="first_name"]').setValue('Test');
        await $('[data-qa="last_name"]').setValue('User');
        await $('[data-qa="address"]').setValue('123 Test St');
        await $('#country').selectByVisibleText('United States');
        await $('[data-qa="state"]').setValue('California');
        await $('[data-qa="city"]').setValue('Los Angeles');
        await $('[data-qa="zipcode"]').setValue('90001');
        await $('[data-qa="mobile_number"]').setValue('1234567890');

        const createBtn = await $('button[data-qa="create-account"]');
        await createBtn.scrollIntoView({ block: 'center' });
        await browser.execute((el) => el.click(), createBtn);

        const successMsg = await $('b=Account Created!');
        await successMsg.waitForDisplayed({ timeout: 20000 });
        await expect(successMsg).toBeDisplayed();
    });
    });

    it('should sign in with correct credentials', async () => {
        it('should sign in with correct credentials', async () => {
        await browser.url('https://automationexercise.com/login');
        const emailInput = await $('[data-qa="login-email"]');
        
        await emailInput.waitForExist({ 
            timeout: 20000, 
            timeoutMsg: 'Email field did not appear in time' 
        });

        await emailInput.scrollIntoView();
        await emailInput.setValue('tester_gemini@mail.com');
        await $('[data-qa="login-password"]').setValue('Password123!');
        const loginBtn = await $('button[data-qa="login-button"]');
        await browser.execute((el) => el.click(), loginBtn);

        const loginStatus = await $('*=Logged in as');
        await loginStatus.waitForDisplayed({ timeout: 15000 });
        await expect(loginStatus).toBeDisplayed();
    });
    });

    it('should open product details page', async () => {
        await browser.url('https://automationexercise.com/products');
        
        const viewProductBtn = await $('//a[text()="View Product"]');
        await viewProductBtn.scrollIntoView({ block: 'center' });
        await browser.execute((el) => el.click(), viewProductBtn);
        
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/product_details/'),
            {
                timeout: 15000,
                timeoutMsg: 'Expected URL to change to product details page'
            }
        );

        const productInfo = await $('.product-information');
        await productInfo.waitForExist({ timeout: 15000 });
        await expect(productInfo).toBeDisplayed();
    });

    it('should add product to basket and verify cart', async () => {
        await browser.url('https://automationexercise.com/products');

        const firstProduct = await $('.single-products');
        await firstProduct.scrollIntoView({ block: 'center' });
        
        const addToCartBtn = await $('.overlay-content .add-to-cart');
        await firstProduct.moveTo();
        await addToCartBtn.waitForDisplayed();
        await browser.execute((el) => el.click(), addToCartBtn);
        const viewCartLink = await $('//u[text()="View Cart"]/parent::a');
        await viewCartLink.waitForClickable({ timeout: 15000 });
        await browser.execute((el) => el.click(), viewCartLink);

        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/view_cart'),
            {
                timeout: 15000,
                timeoutMsg: 'Did not redirect to the cart page'
            }
        );

        const cartTable = await $('#cart_info');
        await cartTable.waitForExist({ timeout: 15000 });
        await expect(cartTable).toBeDisplayed();

        const checkoutBtn = await $('.check_out');
        await expect(checkoutBtn).toBeDisplayed();
    });

    it('should filter products on sidebar', async () => {
        await browser.url('https://automationexercise.com/products');

        const womenCategory = await $('//a[contains(@href, "#Women")]');
        await womenCategory.scrollIntoView({ block: 'center' });
        await browser.execute((el) => el.click(), womenCategory);
        const dressSubCategory = await $('//div[@id="Women"]//a[contains(text(),"Dress")]');
        
        await dressSubCategory.waitForClickable({ 
            timeout: 15000,
            timeoutMsg: 'Dress sub-category did not become clickable' 
        });
        
        await browser.execute((el) => el.click(), dressSubCategory);

        const title = await $('h2.title');
        await title.waitForDisplayed({ timeout: 15000 });
        await expect(title).toHaveText('WOMEN - DRESS PRODUCTS');
        
        const products = await $$('.single-products');
        await expect(products.length).toBeGreaterThan(0);
    });
});