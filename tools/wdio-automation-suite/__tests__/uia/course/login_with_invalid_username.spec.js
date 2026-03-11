import LoginPage from '../pageobjects/login.page.js';

describe('Login with invalid username', () => {
    beforeEach(async () => {
        await LoginPage.open();
    });

    it('should display an error message for invalid username', async () => {
        await LoginPage.enterUsername('invalidUsername');
        await LoginPage.enterPassword('validPassword');
        await LoginPage.clickLoginButton();
        
        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toBe('Error message indicating invalid username is displayed');
    });
});