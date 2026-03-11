import LoginPage from '../pageobjects/login.page.js';

describe('API login with SQL injection in username', () => {
    it('should return 400 status and error message for SQL injection in username', async () => {
        const response = await browser.call(async () => {
            return await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: "admin' OR '1'='1",
                    password: 'anyPassword'
                }),
            });
        });

        expect(response.status).toBe(400);
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('error');
    });
});