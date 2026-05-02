// =====================
// INTEGRAL SOLVER (ULTRA PRO MAX 🔥 FIXED)
// =====================

function solveIntegral(expression){

  try{

    // =====================
    // CLEAN INPUT
    // =====================
    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/integrate|∫/g,"");

    // =====================
    // MULTIPLY FIX (SAFE UPGRADE)
    // =====================
    clean = clean
      .replace(/(\d)(x)/g,"$1*$2")
      .replace(/(\d)\(/g,"$1*(");

    // =====================
    // SPLIT TERMS
    // =====================
    let terms = clean.match(
 /[\+\-]?\d*\.?\d*\*?x\^\d+|[\+\-]?\d*\.?\d*\*?x|[\+\-]?\d+|sin\([^)]+\)|cos\([^)]+\)|tan\([^)]+\)/g
);
if(!/[()sincoztanln]/i.test(final)){
  final = simplifyExpression(final);
}
    if(!terms){
      return {
        answer: "❌ Invalid integral",
        steps: ["Try: integrate x^2 + 3x"]
      };
    }

    let results = [];
    let steps = [
      `📘 Given: ∫(${expression.replace(/integrate|∫/gi,"")}) dx`,
      `📗 Apply integration rules`
    ];

    // =====================
    // PROCESS TERMS
    // =====================
    terms.forEach(term => {

      term = term.replace(/\*/g,"");

      // =====================
      // POWER RULE
      // =====================
      let power = term.match(/^([\+\-]?\d*\.?\d*)x\^(\d+)$/);

      if(power){
        let a = parseFloat(power[1] || 1);
        let n = parseInt(power[2]);

        let newPow = n + 1;
        let coeff = a / newPow;

        let resultTerm =
          coeff === 1 ? `x^${newPow}` :
          `${coeff}x^${newPow}`;

        results.push(resultTerm);

        steps.push(`📙 ∫(${term}) = ${resultTerm}`);
        return;
      }

      // =====================
      // LINEAR
      // =====================
      let linear = term.match(/^([\+\-]?\d*\.?\d*)x$/);

      if(linear){
        let a = parseFloat(linear[1] || 1);
        let resultTerm = `${a/2}x^2`;

        results.push(resultTerm);
        steps.push(`📙 ∫(${term}) = ${resultTerm}`);
        return;
      }

      // =====================
      // CONSTANT
      // =====================
      if(/^[\+\-]?\d+(\.\d+)?$/.test(term)){
        let resultTerm = `${term}x`;

        results.push(resultTerm);
        steps.push(`📙 ∫(${term}) = ${resultTerm}`);
        return;
      }

      // =====================
      // TRIG
      // =====================
      if(term === "sin(x)"){
        results.push("-cos(x)");
        steps.push(`📙 ∫sin(x) = -cos(x)`);
        return;
      }

      if(term === "cos(x)"){
        results.push("sin(x)");
        steps.push(`📙 ∫cos(x) = sin(x)`);
        return;
      }

      if(term === "tan(x)"){
        results.push("-ln|cos(x)|");
        steps.push(`📙 ∫tan(x) = -ln|cos(x)|`);
        return;
      }

    });

    // =====================
    // FINAL RESULT
    // =====================
    let final = results.join(" + ")
      .replace(/\+\s\-/g,"- ")
      .replace(/\s+/g," ")
      .trim();

    if(!final) final = "0";

    if(!/[()sincoztanln]/i.test(final)){
  final = simplifyExpression(final);
}

    steps.push(`📕 Final Answer: ${final} + C`);

    return {
      answer: `✅ ${final} + C`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Integral failed"]
    };
  }
}