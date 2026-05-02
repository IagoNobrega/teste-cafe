import authPage from './pages/auth-page.js';

fixture `Authentication Test Suite`
    .page(authPage.loginUrl);

test('Login inválido deve exibir erro de validação', async t => {
    await t
        .navigateTo(authPage.loginUrl)
        .expect(authPage.loginHeader.exists).ok()
        .expect(authPage.userInput.exists).ok()
        .expect(authPage.passwordInput.exists).ok();

    await authPage.fillLoginForm('usuarioinvalido', 'Senha123456');
    await authPage.submitLogin();

    await t.expect(authPage.invalidEmailError.exists).ok();
});

test('Cadastro completo deve exibir campos e validações de UX', async t => {
    await t
        .navigateTo(authPage.registerUrl)
        .expect(authPage.registerHeader.exists).ok()
        .expect(authPage.userInput.exists).ok()
        .expect(authPage.emailInput.exists).ok()
        .expect(authPage.passwordInput.exists).ok()
        .expect(authPage.registerButton.exists).ok();

    await authPage.fillRegisterForm('Teste Usuário', `testuser+${Date.now()}@example.com`, 'Senha123456');
    await t.expect(authPage.requiredNameError.exists).notOk();
});

test('Fluxo de cadastro e login deve permitir prosseguir sem erro de validação', async t => {
    const email = `testuser+${Date.now()}@example.com`;
    const password = 'Senha123456';

    await t.navigateTo(authPage.registerUrl);
    await authPage.fillRegisterForm('Teste Usuário', email, password);
    await authPage.submitRegister();
    await t.wait(2000);
    await t.expect(authPage.requiredNameError.exists).notOk();

    await t.navigateTo(authPage.loginUrl);
    await authPage.fillLoginForm(email, password);
    await authPage.submitLogin();
    await t.expect(authPage.invalidEmailError.exists).notOk();
});
