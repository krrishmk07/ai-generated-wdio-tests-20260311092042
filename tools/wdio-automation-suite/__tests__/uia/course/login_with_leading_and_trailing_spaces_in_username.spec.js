import LoginPage from '../pageobjects/login.page.js';
import DashboardPage from '../pageobjects/dashboard.page.js';

describe('Login with leading and trailing spaces in username', () => {
    it('should redirect user to the dashboard after logging in with valid credentials', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('   validUser   ');
        await LoginPage.enterPassword('valid password');
        await LoginPage.clickLoginButton();
        
        const isDashboardDisplayed = await DashboardPage.isDisplayed();
        expect(isDashboardDisplayed).toBe(true);
    });
});