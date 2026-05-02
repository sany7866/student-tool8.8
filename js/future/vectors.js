// =====================
// VECTOR ENGINE (ULTRA PRO SAFE FIX)
// =====================

function solveVector(input){

  try{

    let clean = input
      .toLowerCase()
      .replace(/\s+/g,"");

    // =====================
    // MAGNITUDE |a,b|
    // =====================
    if(/\|.*\|/.test(clean)){

      let m = clean.match(/\|([^,]+),([^|]+)\|/);

      if(!m){
        return { answer:"❌ Invalid magnitude", steps:[] };
      }

      let x = parseFloat(m[1]);
      let y = parseFloat(m[2]);

      if(isNaN(x) || isNaN(y)){
        return { answer:"❌ Invalid numbers", steps:[] };
      }

      let mag = Math.sqrt(x*x + y*y);
      mag = parseFloat(mag.toFixed(6));

      return {
        answer: `✅ |v| = ${mag}`,
        steps: [
          `📘 Vector: (${x}, ${y})`,
          `📗 √(x² + y²)`,
          `📙 √(${x}² + ${y}²)`,
          `📕 = ${mag}`
        ]
      };
    }

    // =====================
    // DOT PRODUCT
    // =====================
    if(clean.startsWith("dot")){

      let m = clean.match(/dot\((.+),(.+);(.+),(.+)\)/);

      if(!m){
        return { answer:"❌ Invalid dot format", steps:[] };
      }

      let a1 = parseFloat(m[1]);
      let a2 = parseFloat(m[2]);
      let b1 = parseFloat(m[3]);
      let b2 = parseFloat(m[4]);

      if([a1,a2,b1,b2].some(isNaN)){
        return { answer:"❌ Invalid dot numbers", steps:[] };
      }

      let dot = a1*b1 + a2*b2;

      return {
        answer: `✅ Dot = ${dot}`,
        steps: [
          `📘 (${a1},${a2}) · (${b1},${b2})`,
          `📗 a₁b₁ + a₂b₂`,
          `📙 = ${dot}`
        ]
      };
    }

    // =====================
    // CROSS PRODUCT
    // =====================
    if(clean.startsWith("cross")){

      let m = clean.match(/cross\((.+),(.+),(.+);(.+),(.+),(.+)\)/);

      if(!m){
        return {
          answer: "❌ Invalid cross format",
          steps: ["Use: cross(1,2,3;4,5,6)"]
        };
      }

      let a1 = parseFloat(m[1]);
      let a2 = parseFloat(m[2]);
      let a3 = parseFloat(m[3]);
      let b1 = parseFloat(m[4]);
      let b2 = parseFloat(m[5]);
      let b3 = parseFloat(m[6]);

      if([a1,a2,a3,b1,b2,b3].some(isNaN)){
        return { answer:"❌ Invalid cross numbers", steps:[] };
      }

      let cx = a2*b3 - a3*b2;
      let cy = a3*b1 - a1*b3;
      let cz = a1*b2 - a2*b1;

      return {
        answer: `✅ A × B = (${cx}, ${cy}, ${cz})`,
        steps: [
          `📘 A(${a1},${a2},${a3}), B(${b1},${b2},${b3})`,
          `📙 cross formula applied`,
          `📕 (${cx},${cy},${cz})`
        ]
      };
    }

    // =====================
    // PROJECTION
    // =====================
    if(clean.startsWith("proj")){

      let m = clean.match(/proj\((.+),(.+);(.+),(.+)\)/);

      if(!m){
        return { answer:"❌ Invalid projection", steps:[] };
      }

      let a1 = parseFloat(m[1]);
      let a2 = parseFloat(m[2]);
      let b1 = parseFloat(m[3]);
      let b2 = parseFloat(m[4]);

      if([a1,a2,b1,b2].some(isNaN)){
        return { answer:"❌ Invalid projection numbers", steps:[] };
      }

      let dot = a1*b1 + a2*b2;
      let magB2 = b1*b1 + b2*b2;

      if(magB2 === 0){
        return { answer:"❌ Zero vector", steps:[] };
      }

      let k = dot / magB2;

      let px = k * b1;
      let py = k * b2;

      return {
        answer: `✅ Projection = (${px}, ${py})`,
        steps: [
          `📘 A·B = ${dot}`,
          `📗 |B|² = ${magB2}`,
          `📙 k = ${k}`,
          `📕 (${px},${py})`
        ]
      };
    }

    // =====================
    // ANGLE
    // =====================
    if(clean.startsWith("angle")){

      let m = clean.match(/angle\((.+),(.+);(.+),(.+)\)/);

      if(!m){
        return { answer:"❌ Invalid angle", steps:[] };
      }

      let a1 = parseFloat(m[1]);
      let a2 = parseFloat(m[2]);
      let b1 = parseFloat(m[3]);
      let b2 = parseFloat(m[4]);

      let dot = a1*b1 + a2*b2;

      let magA = Math.sqrt(a1*a1 + a2*a2);
      let magB = Math.sqrt(b1*b1 + b2*b2);

      if(magA === 0 || magB === 0){
        return { answer:"❌ Zero vector angle undefined", steps:[] };
      }

      let cosθ = dot / (magA * magB);

      let angle = Math.acos(Math.max(-1, Math.min(1, cosθ))) * (180/Math.PI);

      return {
        answer: `✅ θ = ${angle}°`,
        steps: [
          `📘 cosθ = ${dot}/(${magA}×${magB})`,
          `📕 θ = ${angle}°`
        ]
      };
    }

    // =====================
    // UNIT VECTOR
    // =====================
    if(clean.startsWith("unit")){

      let m = clean.match(/unit\((.+),(.+)\)/);

      if(!m){
        return { answer:"❌ Invalid unit", steps:[] };
      }

      let x = parseFloat(m[1]);
      let y = parseFloat(m[2]);

      let mag = Math.sqrt(x*x + y*y);

      if(mag === 0){
        return { answer:"❌ Zero vector", steps:[] };
      }

      let ux = x/mag;
      let uy = y/mag;

      return {
        answer: `✅ Unit = (${ux}, ${uy})`,
        steps: [
          `📘 |v| = ${mag}`,
          `📕 (${ux},${uy})`
        ]
      };
    }

    return {
      answer: "❌ Invalid vector input",
      steps: ["Try: |3,4| or dot(1,2;3,4)"]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Vector engine failed"]
    };
  }
}