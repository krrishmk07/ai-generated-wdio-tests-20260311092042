import { expect } from 'chai';
import LoginPage from '../pageobjects/login.page';

describe('API login with invalid username', () => {
    it('should return 401 status and error message when sending POST request with invalid username', async () => {
        const invalidUsername = 'invalidUser';
        const validPassword = 'validPassword123';
        const response = await browser.call(async () => {
            const res = await fetch(`${browser.config.baseUrl}/api/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: invalidUsername,
                    password: validPassword,
                }),
            });
            return res;
        });

        expect(response.status).to.equal(401);
        const responseBody = await response.json();
        expect(responseBody).to.have.property('error');
    });
});