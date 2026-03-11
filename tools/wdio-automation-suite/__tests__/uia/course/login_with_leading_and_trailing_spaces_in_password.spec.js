import LoginPage from '../pageobjects/login.page';
import DashboardPage from '../pageobjects/dashboard.page';

describe('Login with leading and trailing spaces in password', () => {
    it('should redirect user to the dashboard after logging in with valid credentials', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername'); // Assuming validUsername is predefined
        await LoginPage.enterPassword('   validPass   ');
        await LoginPage.clickLoginButton();
        await expect(DashboardPage.isDisplayed()).toBe(true);
    });
});