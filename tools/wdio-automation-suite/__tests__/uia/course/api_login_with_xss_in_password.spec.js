import { expect } from 'chai';
import LoginPage from '../pageobjects/login.page';

describe('API login with XSS in password', () => {
    it('should return 400 status and error message without executing script', async () => {
        const response = await browser.call(async () => {
            return await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: 'validUsername',
                    password: '<script>alert(1)</script>',
                }),
            });
        });

        expect(response.status).to.equal(400);
        const responseBody = await response.json();
        expect(responseBody).to.have.property('error').that.includes('Invalid credentials');
    });
});