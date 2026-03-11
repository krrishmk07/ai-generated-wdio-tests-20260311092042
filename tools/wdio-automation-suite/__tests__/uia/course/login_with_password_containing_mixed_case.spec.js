import LoginPage from '../pageobjects/login.page';

describe('Login with password containing mixed case', () => {
    it('should redirect user to the dashboard after successful login', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('VaLiDPaSs');
        await LoginPage.clickLoginButton();
        
        const isDashboardVisible = await LoginPage.isDashboardVisible();
        expect(isDashboardVisible).toBe(true);
    });
});