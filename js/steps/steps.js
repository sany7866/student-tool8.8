// =====================
// AI TEACHER ENGINE (ULTRA PRO FINAL - SAFE FIX)
// =====================

// =====================
// SAFE TEXT HELPER 🔥
// =====================
function safeText(str){
  return String(str ?? "")
    .replace(/</g,"&lt;")
    .replace(/>/g,"&gt;");
}

// =====================
// STEP UI BOX
// =====================
function explainStep(title, explanation){
  return `
    <div class="step-box">
      <div class="step-title">${safeText(title)}</div>
      <div class="step-explain">${safeText(explanation)}</div>
    </div>
  `;
}


// =====================
// MAIN GENERATOR
// =====================
function generateSteps(type, data){

  switch(type){

    case "quadratic":
      return quadraticSteps(data);

    case "derivative":
      return derivativeSteps(data);

    case "integral":
      return integralSteps(data);

    case "trigonometry":
      return trigSteps(data);

    case "linear":
      return linearSteps(data);

    default:
      return generalSteps(data);
  }
}


// =====================
// QUADRATIC
// =====================
function quadraticSteps({a,b,c,D,x1,x2} = {}){

  a = a ?? 0;
  b = b ?? 0;
  c = c ?? 0;
  D = D ?? 0;
  x1 = x1 ?? "N/A";
  x2 = x2 ?? "N/A";

  return [
    explainStep("📘 Step 1: Equation",
      `${a}x² + ${b}x + ${c} = 0`
    ),

    explainStep("📗 Step 2: Formula",
      `x = (-b ± √(b² - 4ac)) / 2a`
    ),

    explainStep("📙 Step 3: Discriminant",
      `D = ${b}² - 4(${a})(${c}) = ${D}`
    ),

    explainStep("📕 Final Answer",
      `x₁ = ${x1}, x₂ = ${x2}`
    )
  ];
}


// =====================
// DERIVATIVE
// =====================
function derivativeSteps({original, result} = {}){

  original = original ?? "";
  result = result ?? "";

  return [
    explainStep("📘 Given", original),
    explainStep("📗 Rule", "d/dx(xⁿ) = n·xⁿ⁻¹"),
    explainStep("📙 Apply", `Result: ${result}`),
    explainStep("📕 Final Answer", result)
  ];
}


// =====================
// INTEGRAL
// =====================
function integralSteps({original, n, result} = {}){

  n = n ?? 0;
  result = result ?? "";

  return [
    explainStep("📘 Given", original),
    explainStep("📗 Rule", "∫xⁿ dx = xⁿ⁺¹ / (n+1)"),
    explainStep("📙 Power Increase", `${n}+1 = ${Number(n)+1}`),
    explainStep("📕 Final Answer", `${result} + C`)
  ];
}


// =====================
// TRIG
// =====================
function trigSteps({func,deg,result} = {}){

  func = func ?? "";
  deg = deg ?? 0;
  result = result ?? "";

  return [
    explainStep("📘 Given", `${func}(${deg}°)`),
    explainStep("📗 Convert", `${deg} × π/180`),
    explainStep("📙 Apply Function", func),
    explainStep("📕 Final Answer", result)
  ];
}


// =====================
// LINEAR
// =====================
function linearSteps({eq1,eq2,x,y} = {}){

  return [
    explainStep("📘 Given", `${eq1 ?? ""} , ${eq2 ?? ""}`),
    explainStep("📗 Method", "Elimination / Substitution"),
    explainStep("📙 Solve", `x = ${x ?? "N/A"}, y = ${y ?? "N/A"}`),
    explainStep("📕 Final Answer", `x=${x ?? "N/A"}, y=${y ?? "N/A"}`)
  ];
}


// =====================
// GENERAL
// =====================
function generalSteps({input, result} = {}){

  return [
    explainStep("📘 Given", input ?? ""),
    explainStep("📗 Process", "Apply arithmetic rules"),
    explainStep("📙 Simplify", "Step by step"),
    explainStep("📕 Final Answer", String(result ?? ""))
  ];
}