import "../../style.css";
import { loginUser } from "../../api/auth.js";
import { renderHeader } from "../../ui/header.js";
import { renderFooter } from "../../ui/footer.js";

const ROOT = import.meta.env.BASE_URL;

document.querySelector("#app").innerHTML = `
  ${renderHeader()}
  <main class="auth-page">
  <img class="auth-photo" src="${ROOT}images/Hero%20photograph.png" alt="A bowl of matcha" />
    <div class="auth-content">
    <p class="page-label">Your Koke Account</p>
      <h1 class="page-title">Welcome Back</h1>
      <p class="page-intro">Sign in to find your order and save time at checkout.</p>

      <form id="login-form" class="form" method="post">
        <label for="email">Email:</label>
        <input type="email" class="input" id="email" name="email" placeholder="Enter your email" required />
        <label for="password">Password:</label>
        <input type="password" class="input" id="password" name="password" placeholder="Enter your password" required />
        <p class="password-reset"><a href="${ROOT}auth/reset">Forgot your password?</a></p>
        <button type="submit" class="btn-primary">Login →</button>
      </form>
      <div class="auth-switch">
  
  <span>New to Koke? <a href="${ROOT}auth/signup">Create an account</a></span>
</div>
    </div>
    
  </main>
  ${renderFooter()}
`;

document.querySelector("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  try {
    await loginUser({ email, password });
    window.location.href = ROOT;
  } catch (error) {
    alert(error.message);
  }
});
