import "./style.css";
import { setupCounter } from "./counter.js";
import { renderHeader } from "./ui/header.js";
import { renderFooter } from "./ui/footer.js";

const app = document.querySelector("#app");
app.className = "";
app.innerHTML = `
  ${renderHeader()}
  <div >koke.</div>
  ${renderFooter()}
`;

setupCounter(document.querySelector("#counter"));
