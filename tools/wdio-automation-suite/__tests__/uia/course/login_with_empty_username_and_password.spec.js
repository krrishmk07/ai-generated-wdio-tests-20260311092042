import LoginPage from '../pageobjects/login.page.js';

describe('Login with empty username and password', () => {
    beforeEach(async () => {
        await LoginPage.open();
    });

    it('should display an error message when username and password fields are empty', async () => {
        await LoginPage.usernameInput.setValue('');
        await LoginPage.passwordInput.setValue('');
        await LoginPage.loginButton.click();

        const errorMessage = await LoginPage.errorMessage.getText();
        expect(errorMessage).toContain('fields cannot be empty');
    });
});