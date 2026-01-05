let startTime = 0;
let elapsedTime = 0;
const time = document.getElementById("time")

function padStart(value) {
    return String(value).padStart(2, "0")
}

function setTime() {
    const minutes = Math.floor(elapsedTime / 60000);
    const seconds = Math.floor((elapsedTime % 60000) / 1000);
    const milliseconds = Math.floor((elapsedTime % 1000) / 10);
    time.innerHTML = `${padStart(minutes)}:${padStart(seconds)}.${padStart(milliseconds)}`;
}

function timer() {
    elapsedTime = Date.now() - startTime; 
    setTime();
}


function startClock() {
    if (interval) return;
    startTime = Date.now() - elapsedTime;
    interval = setInterval(timer, 10);
}

function stopClock() {
    clearInterval(interval);
}

function resetClock() {
    stopClock()
    secondsElapsed = 0;
    setTime()
}