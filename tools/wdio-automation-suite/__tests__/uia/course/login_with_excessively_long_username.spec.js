import LoginPage from '../pageobjects/login.page.js';

describe('Login with excessively long username', () => {
    it('should display an error message indicating username is too long', async () => {
        await LoginPage.open();
        const longUsername = 'a'.repeat(256); // Create a username longer than 255 characters
        await LoginPage.setUsername(longUsername);
        await LoginPage.setPassword('anyPassword'); // Enter any password
        await LoginPage.submit(); // Click the login button
        await expect(LoginPage.errorMessage).toBeDisplayed(); // Check for error message
        await expect(LoginPage.errorMessage).toHaveTextContaining('username is too long'); // Validate error message text
    });
});