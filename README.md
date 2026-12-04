# Ex.No:06 JavaScript Calculator
## Date: 04-12-2026

## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM

### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MintGlass Calculator</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="page-wrap">
    <section class="calc-body" aria-label="JavaScript Calculator">
      <div class="calc-top">
        <h1>MintCalc</h1>
        <span class="pill">Ex.06 &bull; Arithmetic</span>
      </div>

      <div class="screen">
        <div id="prev-expr" class="prev-expr"></div>
        <input id="calc-screen" class="main-output" type="text" value="0" readonly aria-label="Calculator Result">
      </div>

      <div class="btn-grid">
        <button class="btn btn-danger" data-cmd="clear">C</button>
        <button class="btn btn-soft" data-cmd="back">&larr;</button>
        <button class="btn btn-soft" data-val="%">%</button>
        <button class="btn btn-teal" data-val="/">&divide;</button>

        <button class="btn" data-val="7">7</button>
        <button class="btn" data-val="8">8</button>
        <button class="btn" data-val="9">9</button>
        <button class="btn btn-teal" data-val="*">&times;</button>

        <button class="btn" data-val="4">4</button>
        <button class="btn" data-val="5">5</button>
        <button class="btn" data-val="6">6</button>
        <button class="btn btn-teal" data-val="-">&minus;</button>

        <button class="btn" data-val="1">1</button>
        <button class="btn" data-val="2">2</button>
        <button class="btn" data-val="3">3</button>
        <button class="btn btn-teal" data-val="+">+</button>

        <button class="btn btn-wide" data-val="0">0</button>
        <button class="btn" data-val=".">.</button>
        <button class="btn btn-equals" data-cmd="equals">=</button>
      </div>

      <div class="tape-strip" id="tape-strip">
        <span class="tape-label">Last:</span>
        <span id="last-calc" class="tape-val">Ready</span>
      </div>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
:root {
  --bg-top: #e6f4f1;
  --bg-bottom: #f6f8fb;
  --card: #ffffff;
  --screen-bg: #f1f6f5;
  --ink: #132a2e;
  --muted: #647c80;
  --teal: #0f766e;
  --teal-soft: #ccfbf1;
  --teal-hover: #0d5e58;
  --coral: #dc2626;
  --coral-soft: #fee2e2;
  --key: #f8fafc;
  --key-border: #e2e8f0;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Plus Jakarta Sans", system-ui, sans-serif;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, var(--bg-top) 0%, var(--bg-bottom) 100%);
  color: var(--ink);
  padding: 1.5rem;
}

.page-wrap {
  width: min(100%, 380px);
}

.calc-body {
  background: var(--card);
  border-radius: 28px;
  padding: 1.5rem;
  box-shadow: 0 22px 50px rgba(15, 118, 110, 0.12), 0 4px 12px rgba(19, 42, 46, 0.05);
  border: 1px solid rgba(15, 118, 110, 0.1);
}

.calc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.calc-top h1 {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--ink);
}

.pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: var(--teal-soft);
  color: var(--teal);
}

.screen {
  background: var(--screen-bg);
  border-radius: 18px;
  padding: 1rem 1.2rem;
  margin-bottom: 1.25rem;
  text-align: right;
  border: 1px solid #d7e7e4;
}

.prev-expr {
  min-height: 1.3rem;
  font-family: "DM Mono", monospace;
  font-size: 0.88rem;
  color: var(--muted);
}

.main-output {
  width: 100%;
  border: none;
  background: transparent;
  text-align: right;
  font-family: "DM Mono", monospace;
  font-size: 2.3rem;
  font-weight: 500;
  color: var(--ink);
  outline: none;
}

.btn-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.7rem;
}

.btn {
  height: 58px;
  border-radius: 16px;
  border: 1px solid var(--key-border);
  background: var(--key);
  color: var(--ink);
  font-family: inherit;
  font-size: 1.18rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}

.btn:hover {
  background: #eef2f6;
  box-shadow: 0 4px 10px rgba(19, 42, 46, 0.06);
}

.btn:active {
  transform: scale(0.95);
}

.btn-soft {
  background: #edf2f7;
  color: #334155;
}

.btn-danger {
  background: var(--coral-soft);
  color: var(--coral);
  border-color: #fecaca;
}

.btn-danger:hover {
  background: #fecaca;
}

.btn-teal {
  background: var(--teal-soft);
  color: var(--teal);
  border-color: #99f6e4;
  font-size: 1.32rem;
}

.btn-teal:hover {
  background: #99f6e4;
}

.btn-equals {
  background: var(--teal);
  color: #ffffff;
  border-color: transparent;
  font-size: 1.35rem;
}

.btn-equals:hover {
  background: var(--teal-hover);
}

.btn-wide {
  grid-column: span 2;
}

.tape-strip {
  margin-top: 1.15rem;
  padding-top: 0.85rem;
  border-top: 1px dashed var(--key-border);
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--muted);
}

.tape-val {
  font-family: "DM Mono", monospace;
  color: var(--teal);
  font-weight: 500;
}
```

### script.js
```javascript
const screenEl = document.getElementById("calc-screen");
const prevExprEl = document.getElementById("prev-expr");
const lastCalcEl = document.getElementById("last-calc");

let expr = "";
let evaluated = false;

function prettify(str) {
  return str.replace(/\*/g, "Ã—").replace(/\//g, "Ã·").replace(/-/g, "âˆ’");
}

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
```

## OUTPUT

![Calculator Output](output.png)

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
