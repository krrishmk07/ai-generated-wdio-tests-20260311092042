import LoginPage from '../pageobjects/login.page.js';

describe('Login with SQL injection in username', () => {
    before(async () => {
        await LoginPage.open();
    });

    it('should display an error message indicating invalid credentials', async () => {
        await LoginPage.setUsername("'admin' OR '1'='1'");
        await LoginPage.setPassword('anyPassword');
        await LoginPage.submit();

        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toContain('Invalid credentials');
    });
});