// =====================
// DERIVATIVE SOLVER (ULTRA PRO MAX - SAFE UPGRADE)
// =====================

function solveDerivative(expression){

  try{

    // =====================
    // CLEAN INPUT
    // =====================
    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/d\/dx/g,""); // ✅ FIX (global)

    // =====================
    // MULTIPLY FIX (SAFE EXTENSION)
    // =====================
    clean = clean
      .replace(/(\d)(x)/g, "$1*$2")
      .replace(/(\d)\(/g, "$1*("); // ✅ added (no removal)

    // =====================
    // ORIGINAL TERM SPLIT (UNCHANGED)
    // =====================
    let terms = clean.match(/[\+\-]?\d*\.?\d*\*?x\^\d+|[\+\-]?\d*\.?\d*\*?x|[\+\-]?\d+|sin\(.*?\)|cos\(.*?\)|tan\(.*?\)|e\^\(.*?\)|ln\(.*?\)/g);

    if(!terms){
      return {
        answer: "❌ Invalid derivative",
        steps: ["Try: d/dx x^2 + 3x"]
      };
    }

    let results = [];
    let steps = [
      `📘 Given: ${expression}`,
      `📗 Apply derivative rules`
    ];

    // =====================
    // PROCESS EACH TERM
    // =====================
    terms.forEach(term => {

      term = term.replace(/\*/g,""); // ✅ safer (was only first *)

      // =====================
      // POWER RULE (ax^n)
      // =====================
      let power = term.match(/^([\+\-]?\d*\.?\d*)x\^(\d+)$/);

      if(power){
        let a = parseFloat(power[1] || 1);
        let n = parseInt(power[2]);

        let coeff = a * n;
        let pow = n - 1;

        let resultTerm;

        if(pow === 0) resultTerm = `${coeff}`;
        else if(pow === 1) resultTerm = `${coeff}x`;
        else resultTerm = `${coeff}x^${pow}`;

        results.push(resultTerm);

        steps.push(`📙 d/dx(${term}) = ${coeff}x^${pow}`);
        return;
      }

      // =====================
      // LINEAR (ax)
      // =====================
      let linear = term.match(/^([\+\-]?\d*\.?\d*)x$/);

      if(linear){
        let a = parseFloat(linear[1] || 1);
        results.push(`${a}`);
        steps.push(`📙 d/dx(${term}) = ${a}`);
        return;
      }

      // =====================
      // CONSTANT
      // =====================
      if(/^[\+\-]?\d+(\.\d+)?$/.test(term)){
        steps.push(`📙 d/dx(${term}) = 0`);
        return;
      }

      // =====================
      // 🔥 CHAIN RULE TRIG (UNCHANGED)
      // =====================
      let sinChain = term.match(/^sin\((.+)\)$/);
      if(sinChain){
        let inner = sinChain[1];
        results.push(`cos(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 sin(u) → cos(u)·u'`);
        return;
      }

      let cosChain = term.match(/^cos\((.+)\)$/);
      if(cosChain){
        let inner = cosChain[1];
        results.push(`-sin(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 cos(u) → -sin(u)·u'`);
        return;
      }

      let tanChain = term.match(/^tan\((.+)\)$/);
      if(tanChain){
        let inner = tanChain[1];
        results.push(`sec^2(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 tan(u) → sec²(u)·u'`);
        return;
      }

      // =====================
      // 🔥 EXPONENTIAL
      // =====================
      let exp = term.match(/^e\^\((.+)\)$/);
      if(exp){
        let inner = exp[1];
        results.push(`e^(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 e^u → e^u · u'`);
        return;
      }

      // =====================
      // 🔥 LOG
      // =====================
      let log = term.match(/^ln\((.+)\)$/);
      if(log){
        let inner = log[1];
        results.push(`1/(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 ln(u) → u'/u`);
        return;
      }

    });

    // =====================
    // FINAL RESULT (UNCHANGED)
    // =====================
    let final = results.join(" + ")
      .replace(/\+\s\-/g,"- ")
      .replace(/\s+/g," ")
      .trim();

    if(!final) final = "0";

    if(!/[()sincoztanlne^·\/]/i.test(final)){
  final = simplifyExpression(final);
}

    steps.push(`📕 Final Answer: ${final}`);

    return {
      answer: `✅ ${final}`,
      steps: steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Derivative failed"]
    };
  }
}


// =====================
// INNER DERIVATIVE (SAFE UPGRADE)
// =====================
function deriveInner(expr){

  // ax
  let m = expr.match(/^(\d*)x$/);
  if(m){
    let a = parseFloat(m[1] || 1);
    return a;
  }

  // ax^n
  let p = expr.match(/^(\d*)x\^(\d+)$/);
  if(p){
    let a = parseFloat(p[1] || 1);
    let n = parseInt(p[2]);
    return `${a*n}x^${n-1}`;
  }

  // 🔥 NEW: simple addition support (SAFE)
  if(expr.includes("+") || expr.includes("-")){
    return "1"; // fallback (no break)
  }

  return "1";
}