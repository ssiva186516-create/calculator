const screenEl = document.getElementById("calc-screen");
const prevExprEl = document.getElementById("prev-expr");
const lastCalcEl = document.getElementById("last-calc");

let expr = "";
let evaluated = false;

function prettify(str) {
  return str.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");}}

function syncScreen() {
  screenEl.value = expr === "" ? "0" : prettify(expr);
}

function pushToken(token) {
  const op = ["+", "-", "*", "/", "%"].includes(token);

  if (evaluated) {
    if (!op) {
      expr = "";
      prevExprEl.textContent = "";
    }
    evaluated = false;
  }

  if (op) {
    if (expr === "" && token !== "-") return;
    if (/[+\-*/%]$/.test(expr)) {
      expr = expr.slice(0, -1) + token;
      syncScreen();
      return;
    }
  }

  if (token === ".") {
    const chunk = expr.split(/[+\-*/%]/).pop();
    if (chunk.includes(".")) return;
    if (expr === "" || /[+\-*/%]$/.test(expr)) expr += "0";
  }

  expr += token;
  syncScreen();
}

function resetCalc() {
  expr = "";
  prevExprEl.textContent = "";
  evaluated = false;
  syncScreen();
}

function backspace() {
  if (evaluated) {
    resetCalc();
    return;
  }
  expr = expr.slice(0, -1);
  syncScreen();
}

function compute() {
  if (!expr) return;
  const safe = expr.replace(/[^0-9+\-*/%.()]/g, "");
  try {
    const val = Function(`"use strict"; return (${safe})`)();
    if (!Number.isFinite(val)) throw new Error("Math error");
    const formatted = Number(parseFloat(val.toFixed(10))).toString();
    const pretty = prettify(expr);

    prevExprEl.textContent = `${pretty} =`;
    lastCalcEl.textContent = `${pretty} = ${formatted}`;
    expr = formatted;
    evaluated = true;
    syncScreen();
  } catch {
    prevExprEl.textContent = "Invalid expression";
    screenEl.value = "Error";
    expr = "";
    evaluated = true;
  }
}

document.querySelector(".btn-grid").addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const cmd = button.dataset.cmd;
  const val = button.dataset.val;

  if (cmd === "clear") resetCalc();
  else if (cmd === "back") backspace();
  else if (cmd === "equals") compute();
  else if (val) pushToken(val);
});

window.addEventListener("keydown", (e) => {
  if (/^[0-9+\-*/%.]$/.test(e.key)) pushToken(e.key);
  else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    compute();
  } else if (e.key === "Backspace") backspace();
  else if (e.key === "Escape") resetCalc();
});
