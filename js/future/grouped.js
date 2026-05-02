function solveGroupedData(expression){

  try{

    let clean = expression.replace(/\s+/g,"");

    let parts = clean.split(",");

    let classes = [];

    parts.forEach(p=>{
      let m = p.match(/(\d+)-(\d+):(\d+)/);
      if(m){
        let lower = +m[1];
        let upper = +m[2];
        let freq = +m[3];

        let mid = (lower + upper) / 2;

        classes.push({
          lower, upper, freq,
          mid,
          fx: mid * freq
        });
      }
    });

    if(!classes.length){
      return {
        answer:"❌ Invalid grouped data",
        steps:["Use: 0-10:2,10-20:5"]
      };
    }

    let totalF = 0;
    let totalFX = 0;

    classes.forEach(c=>{
      totalF += c.freq;
      totalFX += c.fx;
    });

    let mean = totalFX / totalF;

    // cumulative frequency
    let cf = 0;
    classes.forEach(c=>{
      cf += c.freq;
      c.cf = cf;
    });

    let table = `
      <table>
        <tr><th>Class</th><th>f</th><th>Mid</th><th>fx</th><th>cf</th></tr>
        ${classes.map(c=>`
          <tr>
            <td>${c.lower}-${c.upper}</td>
            <td>${c.freq}</td>
            <td>${c.mid}</td>
            <td>${c.fx}</td>
            <td>${c.cf}</td>
          </tr>
        `).join("")}
      </table>
    `;

    return {
      answer:`Grouped Mean=${mean}`,
      steps:[
        `📘 Grouped Data`,
        table,
        `Σfx=${totalFX}, Σf=${totalF}`,
        `Mean=${mean}`
      ]
    };

  } catch(e){
    return {
      answer:"❌ Error",
      steps:["Grouped data failed"]
    };
  }
}