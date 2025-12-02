let hours = 0;
let minutes = 0;
let seconds = 0;
let timer = null;
let isRunning = false;

 function updateDisplay() {
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
 }
function Start() {

    if (isRunning) return;  
    isRunning = true;

    timer = setInterval(() => {

        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 1000);  
}

function Stop() {
    if (!isRunning) return;
    isRunning = false;
    clearInterval(timer);
}
function Reset() {
    isRunning = false;
    clearInterval(timer);
    hours = 0;
    minutes = 0;
    seconds = 0;
    updateDisplay();
}