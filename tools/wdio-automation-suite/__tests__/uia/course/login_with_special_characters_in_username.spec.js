import LoginPage from '../pageobjects/login.page.js';

describe('Login with special characters in username', () => {
    it('should display an error message for invalid username', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('@#$%^&*()');
        await LoginPage.enterPassword('anyPassword');
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('invalid username');
    });
});