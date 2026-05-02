import { Selector, t } from 'testcafe';

class AuthPage {
    constructor () {
        this.baseUrl = 'https://automationpratice.com.br';
        this.loginUrl = `${this.baseUrl}/login`;
        this.registerUrl = `${this.baseUrl}/register`;

        this.userInput = Selector('#user');
        this.emailInput = Selector('#email');
        this.passwordInput = Selector('#password');
        this.loginButton = Selector('#btnLogin');
        this.registerButton = Selector('#btnRegister');

        this.loginHeader = Selector('body').withText('Login');
        this.registerHeader = Selector('body').withText('Cadastro de usuário');
        this.invalidEmailError = Selector('body').withText('E-mail inválido.');
        this.requiredNameError = Selector('body').withText('O campo nome deve ser prenchido');
        this.rememberCheckbox = Selector('#materialUnchecked');
    }

    async fillRegisterForm (userName, email, password) {
        await t
            .typeText(this.userInput, userName, { replace: true })
            .typeText(this.emailInput, email, { replace: true })
            .typeText(this.passwordInput, password, { replace: true });
    }

    async submitRegister () {
        await t.click(this.registerButton);
    }

    async fillLoginForm (userName, password) {
        await t
            .typeText(this.userInput, userName, { replace: true })
            .typeText(this.passwordInput, password, { replace: true });
    }

    async submitLogin () {
        await t.click(this.loginButton);
    }
}

export default new AuthPage();
