// =====================
// DISPLAY RESULTS (ULTRA PRO - SAFE FIXED)
// =====================

function displayResults(results){

  const resultBox = document.getElementById("result");
  const stepsBox  = document.getElementById("steps");

  if(!resultBox) return;

  // =====================
  // CLEAR OLD
  // =====================
  resultBox.innerHTML = "";
  if(stepsBox) stepsBox.innerHTML = "";

  // =====================
  // EMPTY CHECK
  // =====================
  if(!results || !Array.isArray(results) || results.length === 0){
    resultBox.innerHTML = "❌ No result";
    return;
  }

  let allSteps = [];

  // =====================
  // SAFE TEXT
  // =====================
  function safeText(text){
    return String(text ?? "")
      .replace(/&/g,"&amp;")
      .replace(/</g,"&lt;")
      .replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;")
      .replace(/'/g,"&#39;");
  }

  // =====================
  // LOOP ALL RESULTS
  // =====================
  results.forEach((res, index) => {

    let card = document.createElement("div");
    card.className = "result-card";

    // =====================
    // HEADER
    // =====================
    let title = document.createElement("div");
    title.className = "result-title";
    title.innerText = `🧮 Q${index + 1}: ${res.input || "Question"}`;

    // =====================
    // ANSWER
    // =====================
    let answer = document.createElement("div");
    answer.className = "result-answer";
    answer.innerText = res.answer || "❌ No Answer";

    // =====================
    // BUTTON
    // =====================
    let btn = document.createElement("button");
    btn.className = "toggle-steps-btn";
    btn.type = "button";
    btn.innerText = "📘 Show Steps";

    // =====================
    // STEPS
    // =====================
    let steps = document.createElement("div");
    steps.className = "result-steps";
    steps.style.display = "none";

    let stepData = Array.isArray(res.steps) ? res.steps : ["No steps available"];

    steps.innerHTML = stepData
      .map(step => `<p>${safeText(step)}</p>`)
      .join("");

    allSteps.push(steps);

    // =====================
    // TOGGLE LOGIC (SMART 🔥)
    // =====================
    btn.onclick = () => {

      let isOpen = steps.style.display === "block";

      // close all first
      allSteps.forEach(s => s.style.display = "none");

      document.querySelectorAll(".toggle-steps-btn")
        .forEach(b => b.innerText = "📘 Show Steps");

      if(!isOpen){
        steps.style.display = "block";
        btn.innerText = "❌ Hide Steps";
      }

    };

    // =====================
    // APPEND
    // =====================
    card.appendChild(title);
    card.appendChild(answer);
    card.appendChild(btn);
    card.appendChild(steps);

    resultBox.appendChild(card);

  });

}

// =====================
// TOOL LOADERS (SAFE)
// =====================

function loadPercentageTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Percentage Tool</h3>
    <input id="percentInput" placeholder="e.g. 25%" />
    <button onclick="solvePercentage(document.getElementById('percentInput').value)">
      Solve
    </button>
  `;
}

function loadAlgebraTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Algebra Solver</h3>
    <input id="smartInput" placeholder="e.g. x^2+5x+6=0" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
    <div id="steps"></div>
  `;
}

function loadArithmeticTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Arithmetic</h3>
    <input id="smartInput" placeholder="e.g. 2+3*4" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
  `;
}

function loadGeometryTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Geometry</h3>
    <p>Use Smart Solver for geometry calculations</p>
  `;
}

function loadTrigonometryTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Trigonometry</h3>
    <input id="smartInput" placeholder="e.g. sin(30)" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
  `;
}

function loadCalculusTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Calculus</h3>
    <input id="smartInput" placeholder="d/dx x^2 or integrate x^2" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
  `;
}

function loadStatisticsTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Statistics</h3>
    <input id="smartInput" placeholder="mean 2,4,6,8" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
  `;
}

function loadVectorsTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Vectors</h3>
    <input id="smartInput" placeholder="dot(1,2;3,4)" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
  `;
}

function loadMatricesTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Matrices</h3>
    <input id="smartInput" placeholder="[[1,2],[3,4]]" />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
  `;
}

function loadSmartSolver(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Smart Math Solver</h3>
    <input id="smartInput" placeholder="Ask anything..." />
    <button onclick="runSolver()">Solve</button>
    <div id="result"></div>
    <div id="steps"></div>
  `;
}