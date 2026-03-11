import LoginPage from '../pageobjects/login.page.js';

describe('Login page UI elements', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should check the presence of all UI elements', async () => {
        const usernameField = await LoginPage.usernameField;
        const passwordField = await LoginPage.passwordField;
        const loginButton = await LoginPage.loginButton;
        const rememberMeCheckbox = await LoginPage.rememberMeCheckbox;

        await expect(usernameField).toBeDisplayed();
        await expect(passwordField).toBeDisplayed();
        await expect(loginButton).toBeDisplayed();
        await expect(rememberMeCheckbox).toBeDisplayed();
    });
});