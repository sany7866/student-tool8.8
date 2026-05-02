// =====================
// SIMPLIFIER ENGINE (ULTRA PRO 🔥)
// =====================

function simplifyExpression(expression){

  try{

    if(!expression) return "";

    // =====================
    // CLEAN INPUT
    // =====================
    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/--/g,"+")
      .replace(/\+\+/g,"+")
      .replace(/\+-/g,"-")
      .replace(/-\+/g,"-");

    // =====================
    // SPLIT TERMS
    // =====================
    let terms = clean.match(/[\+\-]?\d*\.?\d*x|[\+\-]?\d+\.?\d*/g);

    if(!terms) return expression;

    let variableSum = 0;
    let constantSum = 0;

    // =====================
    // PROCESS TERMS
    // =====================
    terms.forEach(term => {

      // VARIABLE TERM (ax)
      if(term.includes("x")){

        let coeff = term.replace("x","");

        if(coeff === "" || coeff === "+") coeff = 1;
        else if(coeff === "-") coeff = -1;

        variableSum += parseFloat(coeff);
      }

      // CONSTANT TERM
      else{
        constantSum += parseFloat(term);
      }

    });

    // =====================
    // BUILD RESULT
    // =====================
    let result = "";

    // VARIABLE PART
    if(variableSum !== 0){

      if(variableSum === 1) result += "x";
      else if(variableSum === -1) result += "-x";
      else result += `${round(variableSum)}x`;
    }

    // CONSTANT PART
    if(constantSum !== 0){

      if(result){
        result += constantSum > 0 ? ` + ${round(constantSum)}` : ` - ${Math.abs(round(constantSum))}`;
      } else {
        result += `${round(constantSum)}`;
      }
    }

    // EDGE CASE: 0
    if(!result) result = "0";

    return result;

  } catch(e){
    return expression;
  }
}


// =====================
// ROUND HELPER
// =====================
function round(num){
  return Number(num.toFixed(4));
}