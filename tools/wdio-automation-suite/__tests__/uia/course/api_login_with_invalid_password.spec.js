import { expect } from 'chai';
import LoginPage from '../pageobjects/login.page';

describe('API login with invalid password', () => {
    it('should return 401 status and error message when logging in with valid username and invalid password', async () => {
        const response = await browser.call(async () => {
            return await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: 'validUsername',
                    password: 'invalidPassword'
                }),
            });
        });

        expect(response.status).to.equal(401);
        const responseBody = await response.json();
        expect(responseBody).to.have.property('error').that.is.a('string');
    });
});