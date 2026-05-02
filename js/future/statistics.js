// =====================
// STATISTICS ENGINE (ULTRA PRO)
// =====================

function solveStatistics(expression){

  try{

    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"");

    let numbers = clean.match(/-?\d+(\.\d+)?/g);

    if(!numbers){
      return {
        answer: "❌ No data found",
        steps: ["Enter numbers like: 2,4,6,8"]
      };
    }

    let data = numbers.map(Number);
    let sorted = [...data].sort((a,b)=>a-b);

    // =====================
    // MEAN
    // =====================
    let sum = data.reduce((a,b)=>a+b,0);
    let mean = sum / data.length;

    // =====================
    // MEDIAN
    // =====================
    let median;
    let mid = Math.floor(sorted.length/2);

    if(sorted.length % 2 === 0){
      median = (sorted[mid-1] + sorted[mid]) / 2;
    } else {
      median = sorted[mid];
    }

    // =====================
    // MODE
    // =====================
    let freq = {};
    let maxFreq = 0;
    let mode = [];

    data.forEach(n => {
      freq[n] = (freq[n] || 0) + 1;
      if(freq[n] > maxFreq) maxFreq = freq[n];
    });

    for(let key in freq){
      if(freq[key] === maxFreq){
        mode.push(Number(key));
      }
    }

    // =====================
    // RANGE
    // =====================
    let range = Math.max(...data) - Math.min(...data);

    // =====================
    // FREQUENCY TABLE
    // =====================
    let frequency = {};

    data.forEach(num => {
      frequency[num] = (frequency[num] || 0) + 1;
    });

    let freqKeys = Object.keys(frequency)
      .map(Number)
      .sort((a,b)=>a-b);

    let freqTable = freqKeys.map(k => {
      return `${k} : ${frequency[k]}`;
    }).join(" | ");

    // =====================
    // VARIANCE + STD DEV
    // =====================
    let varianceSum = data.reduce((acc, val) => {
      return acc + Math.pow(val - mean, 2);
    }, 0);

    let variance = varianceSum / data.length;
    let stdDev = Math.sqrt(variance);

    variance = parseFloat(variance.toFixed(6));
    stdDev = parseFloat(stdDev.toFixed(6));

    // =====================
    // STEPS
    // =====================
    let steps = [
      `📘 Data: ${data.join(", ")}`,

      `📗 Mean`,
      `Sum = ${sum}, Count = ${data.length}`,
      `Mean = ${mean}`,

      `📗 Median`,
      `Sorted: ${sorted.join(", ")}`,
      `Median = ${median}`,

      `📗 Mode`,
      `Most frequent: ${mode.join(", ")}`,

      `📗 Range`,
      `${range}`,

      `📗 Variance`,
      `${variance}`,

      `📗 Standard Deviation`,
      `${stdDev}`,

      `📗 Frequency Table`,
      freqTable
    ];

    return {
      answer: `✅ Mean=${mean}, Median=${median}, Mode=${mode.join(",")}, Range=${range}, σ=${stdDev}`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Statistics calculation failed"]
    };
  }
}