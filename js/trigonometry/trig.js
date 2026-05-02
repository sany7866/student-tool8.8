// =====================
// TRIGONOMETRY SOLVER (ULTRA PRO+ SAFE FIX)
// =====================

function solveTrig(expression){

  try{

    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"");

    // =====================
    // 1️⃣ IDENTITIES
    // =====================
    if(clean === "sin^2x+cos^2x" || clean === "sin^2x+cos^2x=1"){
      return {
        answer: "✅ 1",
        steps: [
          `📘 Identity: sin²x + cos²x`,
          `📗 Known formula`,
          `📙 sin²x + cos²x = 1`,
          `✅ Final Answer: 1`
        ]
      };
    }

    // =====================
    // 2️⃣ INVERSE TRIG
    // =====================
    let invMatch = clean.match(/(sin⁻¹|asin|cos⁻¹|acos|tan⁻¹|atan)\(([\-]?\d+(\.\d+)?)\)/);

    if(invMatch){

      const funcMap = {
        "sin⁻¹": "asin",
        "asin": "asin",
        "cos⁻¹": "acos",
        "acos": "acos",
        "tan⁻¹": "atan",
        "atan": "atan"
      };

      let funcKey = invMatch[1];
      let jsFunc = funcMap[funcKey];
      let value = parseFloat(invMatch[2]);

      if(!Math[jsFunc]){
        return {
          answer: "❌ Invalid inverse function",
          steps: ["Unsupported trig function"]
        };
      }

      let rad = Math[jsFunc](value);
      let deg = rad * 180 / Math.PI;

      let result = parseFloat(deg.toFixed(4));

      return {
        answer: `✅ ${result}°`,
        steps: [
          `📘 Given: ${funcKey}(${value})`,
          `📗 Apply inverse function`,
          `📙 Convert radians → degrees`,
          `📕 Result = ${result}°`
        ]
      };
    }

    // =====================
    // 3️⃣ RADIAN INPUT
    // =====================
    let radMatch = clean.match(/(sin|cos|tan)\(([\-]?\d+(\.\d+)?)rad\)/);

    if(radMatch){

      let funcKey = radMatch[1];
      let rad = parseFloat(radMatch[2]);

      let result = Math[funcKey](rad);

      result = parseFloat(result.toFixed(6));

      return {
        answer: `✅ ${result}`,
        steps: [
          `📘 Given: ${funcKey}(${rad} rad)`,
          `📗 Already in radians`,
          `📙 Apply ${funcKey}`,
          `📕 Result = ${result}`
        ]
      };
    }

    // =====================
    // 4️⃣ NORMAL DEGREE
    // =====================
    let m = clean.match(/(sin|cos|tan)\(([\-]?\d+(\.\d+)?)\)/);

    if(!m){
      return {
        answer: "❌ Invalid trig",
        steps: ["Use format: sin(30)"]
      };
    }

    let funcKey = m[1];
    let deg = parseFloat(m[2]);

    let rad = deg * Math.PI / 180;

    let value = Math[funcKey](rad);

    let result = parseFloat(value.toFixed(6));

    if(Math.abs(result) < 0.0000001) result = 0;

    return {
      answer: `✅ ${result}`,
      steps: [
        `📘 Given: ${funcKey}(${deg}°)`,
        `📗 Convert to radians`,
        `📙 ${deg} × π/180 = ${rad.toFixed(6)}`,
        `📕 Apply ${funcKey}`,
        `✅ Final Answer: ${result}`
      ]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Trig calculation failed"]
    };
  }
}