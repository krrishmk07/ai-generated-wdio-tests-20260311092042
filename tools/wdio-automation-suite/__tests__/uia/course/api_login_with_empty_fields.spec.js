import LoginPage from '../pageobjects/login.page.js';

describe('API login with empty fields', () => {
    it('should return 400 status and error message when username and password are empty', async () => {
        const response = await browser.call(async () => {
            return await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: '',
                    password: ''
                })
            });
        });

        expect(response.status).toBe(400);
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('error');
    });
});