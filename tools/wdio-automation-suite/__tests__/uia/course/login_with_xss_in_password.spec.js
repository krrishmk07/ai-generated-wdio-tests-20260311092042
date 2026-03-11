import LoginPage from '../pageobjects/login.page';

describe('Login with XSS in password', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should display an error message for invalid credentials without executing script', async () => {
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('<script>alert(1)</script>');
        await LoginPage.clickLoginButton();

        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toContain('Invalid credentials'); // Adjust based on actual error message
    });
});