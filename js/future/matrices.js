// =====================
// 3x3 DETERMINANT (ULTRA PRO)
// =====================

function solveDeterminant(input){

  try{

    // =====================
    // CHECK 3x3 FORMAT
    // =====================
    let m = input.match(/\[\[(.*?),(.*?),(.*?)\],\[(.*?),(.*?),(.*?)\],\[(.*?),(.*?),(.*?)\]\]/);

    // =====================
    // IF NOT 3x3 → fallback 2x2
    // =====================
    if(!m){
      return solveDeterminant2x2(input);
    }

    // =====================
    // PARSE VALUES
    // =====================
    let a = parseFloat(m[1]);
    let b = parseFloat(m[2]);
    let c = parseFloat(m[3]);

    let d = parseFloat(m[4]);
    let e = parseFloat(m[5]);
    let f = parseFloat(m[6]);

    let g = parseFloat(m[7]);
    let h = parseFloat(m[8]);
    let i = parseFloat(m[9]);

    // =====================
    // FORMULA (COFACTOR EXPANSION)
    // =====================
    let det =
      a * (e*i - f*h) -
      b * (d*i - f*g) +
      c * (d*h - e*g);

    // =====================
    // STEPS (TEACHER STYLE)
    // =====================
    let steps = [
      `📘 Matrix:`,
      `[[${a},${b},${c}],`,
      `[${d},${e},${f}],`,
      `[${g},${h},${i}]]`,

      `📗 Formula (Cofactor Expansion):`,
      `a(ei - fh) - b(di - fg) + c(dh - eg)`,

      `📙 Step 1:`,
      `${a}(${e}×${i} - ${f}×${h})`,

      `📙 Step 2:`,
      `- ${b}(${d}×${i} - ${f}×${g})`,

      `📙 Step 3:`,
      `+ ${c}(${d}×${h} - ${e}×${g})`,

      `📕 Determinant = ${det}`
    ];

    return {
      answer: `✅ det = ${det}`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["3x3 determinant failed"]
    };
  }
}


// =====================
// 2x2 DETERMINANT
// =====================

function solveDeterminant2x2(input){

  let m = input.match(/\[\[(.*?),(.*?)\],\[(.*?),(.*?)\]\]/);

  if(!m){
    return {
      answer: "❌ Invalid matrix",
      steps: ["Use 2x2 or 3x3 format"]
    };
  }

  let a = parseFloat(m[1]);
  let b = parseFloat(m[2]);
  let c = parseFloat(m[3]);
  let d = parseFloat(m[4]);

  let det = (a*d) - (b*c);

  return {
    answer: `✅ det = ${det}`,
    steps: [
      `📘 ad - bc`,
      `📙 (${a}×${d}) - (${b}×${c})`,
      `📕 = ${det}`
    ]
  };
}


// =====================
// MATRIX INVERSE (2x2 ULTRA PRO)
// =====================

function solveInverse(input){

  try{

    let m = input.match(/\[\[(.*?),(.*?)\],\[(.*?),(.*?)\]\]/);

    if(!m){
      return {
        answer: "❌ Invalid format",
        steps: ["Use: inverse[[a,b],[c,d]]"]
      };
    }

    let a = parseFloat(m[1]);
    let b = parseFloat(m[2]);
    let c = parseFloat(m[3]);
    let d = parseFloat(m[4]);

    let det = (a*d) - (b*c);

    if(det === 0){
      return {
        answer: "❌ No inverse exists",
        steps: [
          `📘 Matrix: [[${a},${b}],[${c},${d}]]`,
          `📗 Determinant = ${det}`,
          `📕 Since det = 0 → inverse does not exist`
        ]
      };
    }

    let inv = [
      [ d/det, -b/det ],
      [ -c/det, a/det ]
    ];

    inv = inv.map(row =>
      row.map(val => parseFloat(val.toFixed(6)))
    );

    let steps = [
      `📘 Given Matrix: [[${a},${b}],[${c},${d}]]`,
      `📗 Step 1: Determinant`,
      `det = ad - bc = (${a}×${d}) - (${b}×${c}) = ${det}`,

      `📙 Step 2: Apply inverse formula`,
      `A⁻¹ = (1/det) × [[d, -b], [-c, a]]`,

      `📙 Step 3: Substitute values`,
      `= (1/${det}) × [[${d}, ${-b}], [${-c}, ${a}]]`,

      `📕 Final Answer:`,
      `[[${inv[0][0]}, ${inv[0][1]}],`,
      `[${inv[1][0]}, ${inv[1][1]}]]`
    ];

    return {
      answer: `✅ [[${inv[0][0]}, ${inv[0][1]}],[${inv[1][0]}, ${inv[1][1]}]]`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Matrix inverse failed"]
    };
  }
}