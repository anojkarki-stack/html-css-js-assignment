let count = 0;
let countDisplay = document.getElementById("count");
function updateCount() { countDisplay.textContent = count; }
document.getElementById("incrementBtn").onclick = function () { count++; updateCount(); };
document.getElementById("decrementBtn").onclick = function () { count--; updateCount(); };
document.getElementById("resetBtn").onclick = function () { count = 0; updateCount(); };
