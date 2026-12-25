import "../../style.css";
import { registerUser } from "../../api/auth.js";
import { renderHeader } from "../../ui/header.js";
import { renderFooter } from "../../ui/footer.js";

const ROOT = import.meta.env.BASE_URL;

document.querySelector("#app").innerHTML = `
  ${renderHeader()}
  <main class="auth-page">
    <img class="auth-photo" src="${ROOT}images/Brewing%20photograph.png" alt="Matcha tea" />

    <div class="auth-content">
      <p class="page-label">Your Koke Account</p>
      <h1 class="page-title">Create Your Account</h1>
      <p class="page-intro">Save delivery details and keep your past orders in one place.</p>

      <form id="signup-form" class="form" method="post">
        <div class="form-row">
          <label class="field">First name
            <input class="input" name="firstName" type="text" autocomplete="given-name" placeholder="Your first name" required />
          </label>
          <label class="field">Last name
            <input class="input" name="lastName" type="text" autocomplete="family-name" placeholder="Your last name" required />
          </label>
        </div>
        <label class="field">Email address
          <input class="input" name="email" type="email" autocomplete="email" placeholder="you@example.com" required />
        </label>
        <label class="field">Password
          <input class="input" name="password" type="password" autocomplete="new-password" placeholder="Create a password" minlength="12" aria-describedby="password-help" required />
        </label>
        <p id="password-help" class="form-help">Use at least 12 characters.</p>
        <button class="btn btn-primary" type="submit">Create account →</button>
        <p id="form-message" class="form-message" role="status"></p>
      </form>

      <div class="auth-switch">
  <p class="agreement">By creating an account, you agree to our Terms of Service and Privacy Policy.</p>
  <span>Already have an account? <a href="${ROOT}auth/login">Log in</a></span>
</div>
    </div>

  </main>
  ${renderFooter()}
`;

const form = document.querySelector("#signup-form");
const message = document.querySelector("#form-message");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  message.textContent = "";
  submitButton.disabled = true;

  try {
    const firstName = fields.get("firstName").trim();
    const lastName = fields.get("lastName").trim();
    if (!firstName || !lastName) {
      throw new Error("Please enter your first and last name.");
    }

    const { session } = await registerUser({
      firstName,
      lastName,
      email: fields.get("email").trim(),
      password: fields.get("password"),
    });
    form.reset();
    message.textContent = session
      ? "Your account has been created."
      : "If registration was successful, check your email for a confirmation link.";
  } catch (error) {
    message.textContent =
      error instanceof Error ? error.message : "Account creation failed.";
  } finally {
    submitButton.disabled = false;
  }
});
