// =====================
// LIMIT SYSTEM (CUSTOM PRO LOGIC)
// =====================

const MAX_USAGE = 5;
const RESET_TIME = 12 * 60 * 60 * 1000; // 12 hours
const COOLDOWN_TIME = 30 * 1000; // 30 seconds

let smartUsage = 0;
let lastReset = 0;
let cooldown = false;

// =====================
// INIT
// =====================
function initLimit(){

  smartUsage = parseInt(localStorage.getItem("smartUsage")) || 0;
  lastReset = parseInt(localStorage.getItem("lastReset")) || Date.now();

  checkReset();
  updateCounter();
}

// =====================
// RESET AFTER 12 HOURS
// =====================
function checkReset(){

  let now = Date.now();

  if(now - lastReset > RESET_TIME){
    smartUsage = 0;
    lastReset = now;

    localStorage.setItem("smartUsage", smartUsage);
    localStorage.setItem("lastReset", lastReset);
  }
}

// =====================
// MAIN LIMIT CHECK
// =====================
function checkLimit(type){

  checkReset();

  // 🔥 1. Percentage always free
  if(type === "percentage"){
    return true;
  }

  // 🔥 2. Cooldown active
  if(cooldown){
    showError("⏳ Wait 30 seconds...");
    return false;
  }

  // 🔥 3. Limit reached
  if(smartUsage >= MAX_USAGE){
    startCooldown();
    showError("⚠️ Limit reached! Wait 30 sec...");
    return false;
  }

  // 🔥 4. Allow usage
  smartUsage++;
  localStorage.setItem("smartUsage", smartUsage);

  updateCounter();

  return true;
}

// =====================
// COOLDOWN SYSTEM
// =====================
function startCooldown(){

  cooldown = true;

  let timeLeft = 30;

  let interval = setInterval(() => {

    let el = document.getElementById("usageCounter");

    if(el){
      el.innerHTML = `⏳ Wait ${timeLeft}s...`;
    }

    timeLeft--;

    if(timeLeft <= 0){
      clearInterval(interval);
      cooldown = false;
      updateCounter();
    }

  }, 1000);
}

// =====================
// UI COUNTER
// =====================
function updateCounter(){

  let el = document.getElementById("usageCounter");

  if(!el) return;

  el.innerHTML = `Free Uses: ${smartUsage}/${MAX_USAGE}`;
}

// =====================
// OPTIONAL RESET BUTTON (DEBUG)
// =====================
function resetUsage(){
  localStorage.clear();
  smartUsage = 0;
  updateCounter();
}