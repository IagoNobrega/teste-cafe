import homePage from './pages/home-page.js';

fixture `UX/UI Validation Suite`
    .page(homePage.baseUrl);

test('Navegação principal deve exibir links de Login e Cadastro', async t => {
    await t
        .expect(homePage.loginLink.exists).ok()
        .expect(homePage.registerLink.exists).ok()
        .expect(homePage.cartLink.exists).ok()
        .expect(homePage.wishlistLink.exists).ok()
        .expect(homePage.checkoutLink.exists).ok();
});

test('Home page deve exibir busca e newsletter visíveis', async t => {
    await t
        .expect(homePage.searchInput.exists).ok()
        .expect(homePage.newsletterEmail.exists).ok()
        .expect(homePage.newsletterButton.exists).ok()
        .expect(homePage.footerBranding.exists).ok();
});
