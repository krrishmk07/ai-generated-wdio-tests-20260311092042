import LoginPage from '../pageobjects/login.page';
import DashboardPage from '../pageobjects/dashboard.page';

describe('Login with username containing mixed case', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should redirect user to the dashboard after successful login', async () => {
        await LoginPage.enterUsername('VaLiDUsEr');
        await LoginPage.enterPassword('validPassword'); // Replace with actual valid password
        await LoginPage.clickLoginButton();
        
        const isDashboardDisplayed = await DashboardPage.isDisplayed();
        expect(isDashboardDisplayed).toBe(true);
    });
});