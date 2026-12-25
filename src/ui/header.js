const ROOT = import.meta.env.BASE_URL;

export function renderHeader() {
  return `
        <header class = "site-header">
            <div class="site-header-inner">
                <a href="${ROOT}" class="logo">koke. <span>TEA HOUSE</span></a>
                <nav class="main-nav" aria-label="Main">
                    <a href="${ROOT}pages/shop">Shop Tea</a>
                    <a href="#">Brew guide</a>
                    <a href="#">Field notes</a>
                </nav>    
                <div class="header-actions">
                    <div class="account-menu">
                        <a href="#" class="account-link">Account</a>
                        <nav class="account-dropdown" aria-label="Account">
                            <a href="${ROOT}pages/auth/signup.html">Become a member</a>
                            <a href="${ROOT}pages/auth/login.html">Log in</a>
                        </nav>
                    </div>
                    <a href="${ROOT}pages/cart" class="cart-link"><img src="${ROOT}Shopping%20bag.png" alt="Cart"> Basket (0)</a>
                </div>
            </div>
        </header>
    `;
}
