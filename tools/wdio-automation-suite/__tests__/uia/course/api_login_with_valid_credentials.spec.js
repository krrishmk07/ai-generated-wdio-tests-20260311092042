import { expect } from 'chai';
import LoginPage from '../pageobjects/login.page';

describe('API login with valid credentials', () => {
    it('should send POST request to /api/login with valid username and password', async () => {
        const response = await browser.call(async () => {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: 'validUsername',
                    password: 'validPassword',
                }),
            });
            return res;
        });

        expect(response.status).to.equal(200);
        const data = await response.json();
        expect(data).to.have.property('userData');
    });
});