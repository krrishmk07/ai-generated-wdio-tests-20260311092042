import LoginPage from '../pageobjects/login.page';

describe('Login with excessively long password', () => {
    it('should display an error message indicating password is too long', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('testuser');
        await LoginPage.enterPassword('a'.repeat(256)); // Entering a password longer than 255 characters
        await LoginPage.clickLoginButton();
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveTextContaining('Password is too long'); // Adjust the error message as per the application
    });
});