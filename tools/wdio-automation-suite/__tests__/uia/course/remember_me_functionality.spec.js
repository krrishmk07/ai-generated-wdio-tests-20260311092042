import LoginPage from '../pageobjects/login.page.js';

describe('Remember me functionality', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should pre-fill the username on the login page', async () => {
        await LoginPage.enterUsername('validUsername');
        await LoginPage.enterPassword('validPassword');
        await LoginPage.checkRememberMe();
        await LoginPage.clickLoginButton();
        await LoginPage.logout();
        await LoginPage.open();
        
        const isUsernamePreFilled = await LoginPage.isUsernamePreFilled('validUsername');
        expect(isUsernamePreFilled).toBe(true);
    });
});