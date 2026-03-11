import LoginPage from '../pageobjects/login.page';
import DashboardPage from '../pageobjects/dashboard.page';

describe('Successful login with valid credentials', () => {
    it('should redirect user to the dashboard after successful login', async () => {
        await LoginPage.open();
        await LoginPage.enterUsername('validUsername'); // Replace with actual valid username
        await LoginPage.enterPassword('validPassword'); // Replace with actual valid password
        await LoginPage.clickLoginButton();
        await expect(DashboardPage.isDisplayed()).toBe(true);
    });
});