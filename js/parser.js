// =====================
// ULTRA PRO PARSER (FINAL BEST FIXED)
// =====================

function parseInput(inputRaw){

  if(!inputRaw) return [];

  let normalized = inputRaw
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  // =====================
  // ADVANCED SPLIT
  // =====================
  let parts = normalized.split(/;|\band\b|\n/);

  let results = [];

  parts.forEach(block => {

    // comma based secondary split (safe)
    let subParts = block.split(",");

    subParts.forEach(p => {
      let q = p.trim();
      if(!q) return;

      results.push(analyzeSingle(q));
    });

  });

  return results;
}


// =====================
// SINGLE ANALYZER
// =====================
function analyzeSingle(input){

  let clean = input
    .toLowerCase()
    .replace(/\s+/g, "");

  // =====================
  // REMOVE NOISE
  // =====================
  clean = clean
    .replace(/whatis|calculate|solve|find|answer/g, "")
    .trim();

  // =====================
  // GROUPED DATA
  // =====================
  if(clean.includes("grouped")){
    return {
      type: "grouped",
      expression: input,
      original: input
    };
  }

  // =====================
  // VECTOR
  // =====================
  if(
    clean.includes("|") ||
    clean.includes("dot") ||
    clean.includes("angle") ||
    clean.includes("unit") ||
    clean.includes("cross") ||
    clean.includes("proj")
  ){
    return {
      type: "vector",
      expression: input,
      original: input
    };
  }

  // =====================
  // STATISTICS
  // =====================
  if(
    clean.includes("mean") ||
    clean.includes("median") ||
    clean.includes("mode") ||
    clean.includes("range") ||
    clean.includes("std")
  ){
    return {
      type: "statistics",
      expression: input,
      original: input
    };
  }

  // =====================
  // PERCENTAGE
  // =====================
  if(/\d+[,\|\/]\d+/.test(clean)){
    return {
      type: "percentage",
      expression: clean,
      original: input
    };
  }

  // =====================
  // DERIVATIVE
  // =====================
  if(/d\/dx/.test(clean)){
    return {
      type: "derivative",
      expression: clean,
      original: input
    };
  }

  // =====================
  // INTEGRAL
  // =====================
  if(/integrate|∫/.test(clean)){
    return {
      type: "integral",
      expression: clean,
      original: input
    };
  }

  // =====================
  // TRIGONOMETRY
  // =====================
  if(/sin|cos|tan/.test(clean)){
    return {
      type: "trigonometry",
      expression: clean,
      original: input
    };
  }

  // =====================
  // QUADRATIC
  // =====================
  if(/x\^2/.test(clean)){
    return {
      type: "quadratic",
      expression: clean,
      original: input
    };
  }

  // =====================
  // LINEAR
  // =====================
  if(/[xy]/.test(clean) && clean.includes("=")){
    return {
      type: "linear",
      expression: clean,
      original: input
    };
  }

  // =====================
  // DEFAULT GENERAL
  // =====================
  return {
    type: "general",
    expression: clean,
    original: input
  };
}