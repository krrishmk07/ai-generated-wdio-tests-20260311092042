describe('Login with locked account', () => {
    it('should display an error message indicating account is locked', async () => {
        const loginPage = require('../pageobjects/login.page');

        await loginPage.open();
        await loginPage.enterUsername('validUsername'); // Replace with actual username
        await loginPage.enterPassword('validPassword'); // Replace with actual password
        await loginPage.clickLoginButton();

        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain('Your account is locked'); // Adjust the expected message as necessary
    });
});