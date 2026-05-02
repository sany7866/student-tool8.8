// =====================
// LINEAR EQUATION SOLVER (ULTRA PRO FIXED)
// =====================

function solveLinear(expression){

  try{

    let clean = expression.replace(/\s+/g,"");

    let parts = clean.split(",");

    if(parts.length !== 2){
      return {
        answer: "❌ Invalid system",
        steps: ["Use format: 2x+3y=10, x-y=2"]
      };
    }

    let [eq1, eq2] = parts;

    // =====================
    // PARSE FUNCTION (IMPROVED 🔥)
    // =====================
    function parse(eq){

      let m = eq.match(/^([\-]?\d*\.?\d*)x([+\-]?\d*\.?\d*)y=([\-]?\d*\.?\d+)$/);

      if(!m) throw new Error("Invalid equation");

      // ---- a ----
      let a;
      if(m[1] === "" || m[1] === "+") a = 1;
      else if(m[1] === "-") a = -1;
      else a = parseFloat(m[1]);

      // ---- b ----
      let b;
      if(m[2] === "" || m[2] === "+") b = 1;
      else if(m[2] === "-") b = -1;
      else b = parseFloat(m[2]);

      // ---- c ----
      let c = parseFloat(m[3]);

      return {a,b,c};
    }

    let E1 = parse(eq1);
    let E2 = parse(eq2);

    // =====================
    // DETERMINANT
    // =====================
    let D = E1.a * E2.b - E2.a * E1.b;

    if(D === 0){
      return {
        answer: "❌ No unique solution",
        steps: [
          `📘 ${eq1}`,
          `📘 ${eq2}`,
          `📙 Determinant = 0`,
          `📕 Lines are parallel or identical`
        ]
      };
    }

    // =====================
    // SOLVE (CRAMER)
    // =====================
    let Dx = (E1.c * E2.b - E2.c * E1.b);
    let Dy = (E1.a * E2.c - E2.a * E1.c);

    let x = Dx / D;
    let y = Dy / D;

    // =====================
    // STEPS (UPGRADED 🔥)
    // =====================
    let steps = [

      `📘 Given equations`,
      `${eq1}`,
      `${eq2}`,

      `📗 Step 1: Find determinant`,
      `D = ${E1.a}×${E2.b} - ${E2.a}×${E1.b} = ${D}`,

      `📗 Step 2: Find Dx`,
      `Dx = ${E1.c}×${E2.b} - ${E2.c}×${E1.b} = ${Dx}`,

      `📗 Step 3: Find Dy`,
      `Dy = ${E1.a}×${E2.c} - ${E2.a}×${E1.c} = ${Dy}`,

      `📙 Step 4: Solve`,
      `x = Dx/D = ${Dx}/${D} = ${x}`,
      `y = Dy/D = ${Dy}/${D} = ${y}`,

      `📕 Final Answer: x = ${x}, y = ${y}`
    ];

    return {
      answer: `✅ x = ${x}, y = ${y}`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Invalid linear equations"]
    };
  }
}