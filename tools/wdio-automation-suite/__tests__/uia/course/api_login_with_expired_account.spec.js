import LoginPage from '../pageobjects/login.page';

describe('API login with expired account', () => {
    it('should return 403 status and error message for expired account', async () => {
        const response = await LoginPage.loginWithExpiredAccount();
        expect(response.status).toBe(403);
        expect(response.data.message).toContain('Account is expired');
    });
});

// login.page.js
class LoginPage {
    async loginWithExpiredAccount() {
        const username = 'validUsername'; // replace with actual username
        const password = 'validPassword'; // replace with actual password
        const response = await browser.call(async () => {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });
            return res.json();
        });
        return response;
    }
}

export default new LoginPage();