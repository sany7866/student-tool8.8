// =====================
// GENERAL SOLVER (ULTRA PRO MAX 🚀)
// =====================

function solveGeneral(expression){

  try{

    // =====================
    // STEP 1: RAW INPUT
    // =====================
    let original = expression;

    // =====================
    // STEP 2: CLEAN PREVIEW (for steps only)
    // =====================
    let preview = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/×/g,"*")
      .replace(/÷/g,"/")
      .replace(/\^/g,"^"); // 👈 readable for user

    // =====================
    // STEP 3: CORE CALCULATION
    // =====================
    let result = evaluateMath(expression);

    // =====================
    // STEP 4: SIMPLIFY
    // =====================
    result = simplifyExpression(result);

    // =====================
    // STEP 5: SMART STEP DETECTION 🔥
    // =====================
    let extraStep = "";

    if(/[+\-*/]/.test(expression)){
      extraStep = "📙 Apply BODMAS (Brackets, Orders, Division, Multiplication, Addition, Subtraction)";
    }

    if(/sqrt/.test(expression)){
      extraStep = "📙 Apply square root operation";
    }

    if(/sin|cos|tan/.test(expression)){
      extraStep = "📙 Convert degree to radians and apply trigonometric function";
    }

    if(/log|ln/.test(expression)){
      extraStep = "📙 Apply logarithmic rules";
    }

    // =====================
    // STEP 6: BUILD STEPS
    // =====================
    let steps = [
      `📘 Given: ${original}`,
      `📗 Converted: ${preview}`,
      extraStep || `📙 Applying mathematical operations`,
      `📕 Final Answer: ${result}`
    ];

    // =====================
    // FINAL OUTPUT
    // =====================
    return {
      answer: `✅ ${result}`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: [
        "Invalid or unsupported expression",
        "Try: 5 + 3 * 2",
        "Try: sqrt(16)",
        "Try: sin(30)"
      ]
    };
  }
}