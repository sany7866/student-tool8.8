// =====================
// PERCENTAGE SOLVER
// =====================

function solvePercentage(input){

  let clean = input.replace(/\s+/g,"");

  // match format: 500,450 OR 500/450
  let m = clean.match(/(\d+)[,\/](\d+)/);

  if(!m){
    return {
      answer: "❌ Invalid format",
      steps: [
        "📘 Use format:",
        "Total,Obtained (e.g. 500,450)"
      ]
    };
  }

  let total = parseFloat(m[1]);
  let obtained = parseFloat(m[2]);

  if(total === 0){
    return {
      answer: "❌ Total cannot be 0",
      steps: ["📙 Invalid input"]
    };
  }

  let percent = ((obtained / total) * 100).toFixed(2);

  return {
    answer: `✅ ${percent}%`,
    steps: [
      `📘 Total Marks = ${total}`,
      `📗 Obtained Marks = ${obtained}`,
      `📙 Formula: (Obtained / Total) × 100`,
      `📕 Calculation: (${obtained} / ${total}) × 100`,
      `🎯 Result = ${percent}%`
    ]
  };
}