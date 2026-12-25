import "./style.css";
import { renderHeader } from "./ui/header.js";
import { renderFooter } from "./ui/footer.js";
import { getProducts } from "./api/products.js";

const app = document.querySelector("#app");
app.className = "";
app.innerHTML = `
  ${renderHeader()}
  <section class="hero-section">
    <div class="hero-content">
      <p class="hero-intro">01 / The daily ritual</p>
      <h1 class="hero-title">Tea, slowly.</h1>
      <p class="hero-description">Matcha and loose-leaf greens for the small pauses that make day feel like yours.</p>
      <div class="hero-actions">
        <button class="btn-primary">Explore tea →</button>
        <button class="btn-secondary">Learn to brew</button>
      </div>
    </div>
    <img src="${import.meta.env.BASE_URL}images/Hero%20photograph.png" alt="A bowl of matcha with a bamboo whisk">
    <div class="hero-decor">
      <p class="hero-decor-text">A slower kind of tea house.</p>
      <p class="hero-decor-subtext">FIG. 01 / The morning whisk</p>
    </div>
  </section>

  <section class="tea-shelf">
    <div class="tea-shelf-content">
      <div class="tea-shelf-text">
        <p class="tea-shelf-intro">02 / The tea shelf</p>
        <h2 class="tea-shelf-title">Find your every tea.</h2>
        <p class="tea-shelf-description">Three teas from the Koke shelf.</p>
      </div>
    <button class="btn-secondary">View all teas →</button>
    </div>

    <div class="tea-shelf-grid">
    </div>
  </section>
  ${renderFooter()}
`;
