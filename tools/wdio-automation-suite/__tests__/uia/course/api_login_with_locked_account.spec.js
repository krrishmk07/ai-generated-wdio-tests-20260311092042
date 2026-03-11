import { expect } from 'chai';
import LoginPage from '../pageobjects/login.page';

describe('API login with locked account', () => {
    it('should return 403 status and error message indicating account is locked', async () => {
        const response = await LoginPage.loginWithLockedAccount();
        expect(response.status).to.equal(403);
        expect(response.data.message).to.include('account is locked');
    });
});

// login.page.js
class LoginPage {
    async loginWithLockedAccount() {
        const response = await browser.call(async () => {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: 'lockedUser',
                    password: 'validPassword',
                }),
            });
            return res.json();
        });
        return response;
    }
}

export default new LoginPage();