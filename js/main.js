// =====================
// MAIN CONTROLLER (ULTRA PRO)
// =====================

// global init
window.onload = () => {
  checkReset();
  updateCounter();
  initSmartInput();
};

// =====================
// MAIN SOLVER FUNCTION
// =====================
function runSolver() {

  // =====================
  // LIMIT SYSTEM
  // =====================
  checkReset();

  if (cooldown) {
    alert("⏳ Wait...");
    return;
  }

  if (smartUsage >= maxUsage) {
    startCooldown();
    return;
  } else {
    smartUsage++;
    localStorage.setItem("smartUsage", smartUsage);
  }

  updateCounter();

  // =====================
  // GET INPUT
  // =====================
  let inputRaw = document.getElementById("smartInput").value.trim();

  if (!inputRaw) {
    alert("Enter question!");
    return;
  }

  try {

    // =====================
    // PARSE INPUT (MULTI)
    // =====================
    let parsedQuestions = parseInput(inputRaw);

    let finalResults = [];

    // =====================
    // LOOP ALL QUESTIONS
    // =====================
    parsedQuestions.forEach(q => {

      let result;

      switch (q.type) {

        case "percentage":
          result = solvePercentage(q.expression);
          break;

        case "quadratic":
          result = solveQuadratic(q.expression);
          break;

        case "trigonometry":
          result = solveTrig(q.expression);
          break;

        case "derivative":
          result = solveDerivative(q.expression);
          break;

        case "integral":
          result = solveIntegral(q.expression);
          break;

        case "linear":
          result = solveLinear(q.expression);
          break;

        case "statistics":
          result = solveStatistics(q.expression);
          break;

        case "vector":
          result = solveVector(q.expression);
          break;

        case "grouped":
          result = solveGroupedData(q.expression);
          break;

        default:
          result = solveGeneral(q.expression);
      }

      // safe simplify
      if (result.answer) {
        result.answer = simplifyExpression(result.answer);
      }

      finalResults.push({
        input: q.expression,
        ...result
      });

    });

    // =====================
    // SHOW RESULTS
    // =====================
    showResults(finalResults);

    // =====================
    // SAVE HISTORY
    // =====================
    saveHistory(
      inputRaw,
      finalResults.map(r => r.answer).join(" | ")
    );

  } catch (e) {

    console.error(e);
    showError("❌ Error solving question");

  } finally {

    startCooldown();

  }

}