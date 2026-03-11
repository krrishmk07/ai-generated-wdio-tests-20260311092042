import LoginPage from '../pageobjects/login.page.js';

describe('Login with invalid password', () => {
    beforeEach(async () => {
        await LoginPage.open();
    });

    it('should display an error message indicating invalid password is displayed', async () => {
        await LoginPage.enterUsername('validUsername'); // Replace with a valid username
        await LoginPage.enterPassword('invalidPassword'); // Replace with an invalid password
        await LoginPage.clickLoginButton();
        
        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toContain('Invalid password'); // Adjust the expected message as necessary
    });
});