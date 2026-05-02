import { Selector } from 'testcafe';

class HomePage {
    constructor () {
        this.baseUrl = 'https://automationpratice.com.br';
        this.loginLink = Selector('a').withText('Login');
        this.registerLink = Selector('a').withText('Cadastro');
        this.cartLink = Selector('a').withText('Cart');
        this.wishlistLink = Selector('a').withText('Wishlist');
        this.checkoutLink = Selector('a').withText('Checkout');
        this.searchInput = Selector('input[type=search]');
        this.newsletterEmail = Selector('input[name=EMAIL]');
        this.newsletterButton = Selector('button[name=subscribe]');
        this.homeHeader = Selector('body').withText('HOME');
        this.footerBranding = Selector('body').withText('QAZANDO é o maior');
    }
}

export default new HomePage();
