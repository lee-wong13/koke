const ROOT = import.meta.env.BASE_URL;

export function renderFooter() {
  return `
        <footer class="site-footer">
            <div class="site-footer-inner">
                <div class="footer-logo">
                    <a href="${ROOT}">koke. </a>
                    <span>Matcha and loose-leaf greens.</span>
                </div>
                <nav class="footer-nav" aria-label="Footer">
                    <div class="footer-nav-group">
                        <h2>Explore</h2>
                        <a href="${ROOT}pages/shop">Shop tea</a>
                        <a href="#">Brew guide</a>
                        <a href="#">Field notes</a>
                    </div>
                    <div class="footer-nav-group">
                        <h2>Information</h2>
                        <a href="#">Shipping &amp; returns</a>
                        <a href="${ROOT}contact">Contact</a>
                    </div>
                </nav>
            </div>    
            <div class="footer-bottom">
                    <p>&copy; ${new Date().getFullYear()} koke. All rights reserved.</p>
                    <p>Website by Ada Linn Taule</p>
                    <p class="policy"><a href="#">Privacy Policy</a></p>
            </div>
        </footer>
    `;
}
