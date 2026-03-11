import LoginPage from '../pageobjects/login.page';
import DashboardPage from '../pageobjects/dashboard.page';

describe('Login with password containing numbers', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should redirect user to the dashboard after successful login', async () => {
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('pass123');
        await LoginPage.clickLoginButton();
        
        const isDashboardDisplayed = await DashboardPage.isDisplayed();
        expect(isDashboardDisplayed).toBe(true);
    });
});