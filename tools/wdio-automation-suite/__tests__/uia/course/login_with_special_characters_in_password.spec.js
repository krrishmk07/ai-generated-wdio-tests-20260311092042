import LoginPage from '../pageobjects/login.page';

describe('Login with special characters in password', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should display an error message for invalid password', async () => {
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('!@#$%^&*()'); // Special characters as password
        await LoginPage.clickLoginButton();
        
        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toContain('Invalid password'); // Adjust based on actual error message
    });
});