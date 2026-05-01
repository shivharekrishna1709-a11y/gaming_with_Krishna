let multiplier = 1.00;
let crashed = false;
let crashPoint;
let interval;
let balance = 100;
let bet = 10;

function generateCrashPoint() {
  let r = Math.random();
  if (r < 0.005) return (Math.random() * 90 + 10).toFixed(2); 
  if (r < 0.03) return (Math.random() * 20 + 5).toFixed(2); 
  return (Math.random() * 2 + 1).toFixed(2);                 
}

function startRound() {
  multiplier = 1.00;
  crashed = false;
  crashPoint = generateCrashPoint();
  document.getElementById("multiplier").innerText = multiplier + "x";
  document.getElementById("result").innerText = "";
  
  interval = setInterval(() => {
    if (!crashed) {
      multiplier = (parseFloat(multiplier) + 0.05).toFixed(2);
      document.getElementById("multiplier").innerText = multiplier + "x";

      if (multiplier >= crashPoint) {
        crashed = true;
        clearInterval(interval);
        document.getElementById("result").innerText = "💥 Crashed at " + crashPoint + "x!";
        balance -= bet;
        updateBalance();
      }
    }
  }, 100); 
}

document.getElementById("cashout").addEventListener("click", () => {
  if (!crashed) {
    clearInterval(interval);
    let winnings = bet * multiplier;
    balance += winnings - bet; 
    document.getElementById("result").innerText = 
      `✅ Cashed out at ${multiplier}x! Winnings: ${winnings.toFixed(2)}`;
    updateBalance();
  }
});

document.getElementById("newRound").addEventListener("click", () => {
  clearInterval(interval); 
  startRound();            
});

function updateBalance() {
  document.getElementById("balance").innerText = "Balance: " + balance.toFixed(2);
}

document.getElementById("bet").addEventListener("change", (e) => {
  bet = parseFloat(e.target.value);
});

startRound();