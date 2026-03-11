import LoginPage from '../pageobjects/login.page.js';

describe('Login with password containing special characters', () => {
    before(async () => {
        await browser.url('/login');
    });

    it('should redirect user to the dashboard after successful login', async () => {
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('pass!@#');
        await LoginPage.clickLoginButton();
        
        const currentUrl = await browser.getUrl();
        expect(currentUrl).toContain('/dashboard');
    });
});