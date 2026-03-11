import LoginPage from '../pageobjects/login.page.js';

describe('Login with username containing numbers', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should redirect user to the dashboard after successful login', async () => {
        await LoginPage.enterUsername('user123');
        await LoginPage.enterPassword('validPassword'); // Replace with actual valid password
        await LoginPage.clickLoginButton();
        
        const isDashboardVisible = await LoginPage.isDashboardVisible();
        expect(isDashboardVisible).toBe(true);
    });
});