import LoginPage from '../pageobjects/login.page';

describe('Login with username containing special characters', () => {
    it('should display an error message for invalid username', async () => {
        await LoginPage.open();
        await LoginPage.setUsername('user!@#');
        await LoginPage.setPassword('validPassword'); // Replace with a valid password
        await LoginPage.submit();

        const errorMessage = await LoginPage.getErrorMessage();
        expect(errorMessage).toContain('Invalid username'); // Adjust the expected message accordingly
    });
});