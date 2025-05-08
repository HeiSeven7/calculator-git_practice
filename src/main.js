import "./style.scss";
import "bootstrap/dist/css/bootstrap.min.css";
<<<<<<< HEAD

const numberActions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const mathActions = ["+", "-", "*", "/", "%"];

function createCalculator() {
  const app = document.querySelector("#app");
  app.innerHTML = `
=======
import javascriptLogo from "./javascript.svg";
import viteLogo from "/vite.svg";
import { setupCounter } from "./counter.js";

document.querySelector("#app").innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
>>>>>>> 0e49344 (fix css bootstrap warning)
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <b>Калькулятор</b>
        <span class="badge bg-success" id="result">= 0</span>
      </div>
      <div class="card-body">
        <div id="history" class="mb-2 text-muted">0</div>
        <input id="input" type="text" class="form-control mb-3" readonly />
        <div class="row g-2">
          <div class="col-9">
            <div id="number-buttons" class="row row-cols-3 g-2"></div>
          </div>
          <div class="col-3" id="math-buttons"></div>
        </div>
      </div>
    </div>
<<<<<<< HEAD
  `;

  renderNumberButtons();
  renderMathButtons();
}

function renderNumberButtons() {
  const container = document.getElementById("number-buttons");

  numberActions.forEach((n) => {
    const col = document.createElement("div");
    col.className = "col";
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-primary w-100";
    btn.textContent = n;
    col.appendChild(btn);
    container.appendChild(col);
  });
}

function renderMathButtons() {
  const container = document.getElementById("math-buttons");

  mathActions.forEach((action) => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-danger w-100 mb-2";
    btn.textContent = action;
    btn.onclick = () => handleAction(action);
    container.appendChild(btn);
  });
}

function handleAction(action) {
  const lastIndex = historyList.length - 1;
  if (currentNumber) {
    historyList.push(currentNumber, action);
    currentNumber = "";
  } else if (!isEmpty(historyList)) {
    historyList[lastIndex] = action;
  }
}

createCalculator();
=======
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`;

setupCounter(document.querySelector("#counter"));
>>>>>>> 0e49344 (fix css bootstrap warning)
