import LoginPage from '../pageobjects/login.page';

describe('Login with expired account', () => {
    it('should display an error message indicating account is expired', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('validPassword'); // Replace with actual valid password
        await LoginPage.clickLoginButton();
        
        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toContain('Your account is expired'); // Adjust the expected message as necessary
    });
});