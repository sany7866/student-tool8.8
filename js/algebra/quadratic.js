// =====================
// QUADRATIC SOLVER (ULTRA PRO FIXED)
// =====================

function solveQuadratic(expression){

  try{

    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/=0/g,"");

    // decimal + flexible
    let m = clean.match(/^([\-]?\d*\.?\d*)x\^2([+\-]?\d*\.?\d*)x([+\-]?\d*\.?\d+)$/);

    if(!m){
      return {
        answer: "❌ Invalid quadratic",
        steps: ["Use format: x^2 + 5x + 6 = 0"]
      };
    }

    // =====================
    // SAFE COEFFICIENTS
    // =====================
    let a = (m[1] === "" || m[1] === "+") ? 1 :
            (m[1] === "-") ? -1 : parseFloat(m[1]);

    let b = (m[2] === "" || m[2] === "+") ? 1 :
            (m[2] === "-") ? -1 : parseFloat(m[2]);

    let c = parseFloat(m[3]);

    if(a === 0){
      return {
        answer: "❌ Not quadratic",
        steps: ["a cannot be 0"]
      };
    }

    let D = b*b - 4*a*c;

    const round = (n) => Number(n.toFixed(4));

    let steps = [
      `📘 Given: ${a}x² + ${b}x + ${c} = 0`,
      `📗 Formula: (-b ± √(b² - 4ac)) / 2a`,
      `📙 D = ${b}² - 4(${a})(${c}) = ${D}`
    ];

    // =====================
    // SAFE FACTORIZATION CALL
    // =====================
    let factorData = advancedFactorization(a,b,c);

    if(factorData){
      steps.unshift(`⚡ Factorization: ${factorData.factor}`);
      steps.push(...factorData.steps);
    }

    // =====================
    // REAL ROOTS
    // =====================
    if(D > 0){

      let x1 = round((-b + Math.sqrt(D)) / (2*a));
      let x2 = round((-b - Math.sqrt(D)) / (2*a));

      steps.push(`📕 Two real roots`);
      steps.push(`x₁ = ${x1}`);
      steps.push(`x₂ = ${x2}`);

      return {
        answer: `✅ x = ${x1}, ${x2}`,
        steps
      };
    }

    // =====================
    // ONE ROOT
    // =====================
    else if(D === 0){

      let x = round((-b) / (2*a));

      steps.push(`📕 One repeated root`);
      steps.push(`x = ${x}`);

      return {
        answer: `✅ x = ${x}`,
        steps
      };
    }

    // =====================
    // COMPLEX ROOTS
    // =====================
    else{

      let real = round((-b) / (2*a));
      let imag = round(Math.sqrt(-D) / (2*a));

      steps.push(`📕 Complex roots`);
      steps.push(`x = ${real} ± ${imag}i`);

      return {
        answer: `✅ x = ${real} ± ${imag}i`,
        steps
      };
    }

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Quadratic solving failed"]
    };
  }
}



// =====================
// ADVANCED FACTORIZATION
// SAFE VERSION - NO BREAK
// =====================

function advancedFactorization(a,b,c){

  // only integer-friendly cases
  if(!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)){
    return null;
  }

  let ac = a * c;

  let num1 = null;
  let num2 = null;

  for(let i = -Math.abs(ac); i <= Math.abs(ac); i++){

    if(i === 0) continue;

    if(ac % i === 0){

      let j = ac / i;

      if(i + j === b){
        num1 = i;
        num2 = j;
        break;
      }
    }
  }

  if(num1 === null) return null;

  // =====================
  // GCD HELPER
  // =====================
  function gcd(x,y){
    x = Math.abs(x);
    y = Math.abs(y);

    while(y !== 0){
      let t = y;
      y = x % y;
      x = t;
    }

    return x || 1;
  }

  let g1 = gcd(a, num1);
  let g2 = gcd(num2, c);

  let factor1 = `${g1}x + ${g2}`;
  let factor2 = `${a/g1}x + ${num1/g1}`;

  return {
    factor: `(${factor1})(${factor2})`,
    steps: [
      `📗 Multiply a×c = ${a}×${c} = ${ac}`,
      `📙 Find numbers: ${num1} and ${num2} (sum = ${b})`,
      `📘 Split middle term: ${a}x² + ${num1}x + ${num2}x + ${c}`,
      `📕 Factor form: (${factor1})(${factor2})`
    ]
  };
}