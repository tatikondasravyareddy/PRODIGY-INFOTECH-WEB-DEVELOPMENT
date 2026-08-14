let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

let lapNumber = 0;


// Get HTML elements

const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const lapList = document.getElementById("lapList");


// Format time

function formatTime(time) {

    let hours = Math.floor(time / 3600000);

    let minutes = Math.floor((time % 3600000) / 60000);

    let seconds = Math.floor((time % 60000) / 1000);


    hours = String(hours).padStart(2, "0");

    minutes = String(minutes).padStart(2, "0");

    seconds = String(seconds).padStart(2, "0");


    return `${hours}:${minutes}:${seconds}`;
}


// Update stopwatch display

function updateDisplay() {

    const currentTime = Date.now();

    elapsedTime = currentTime - startTime;

    display.textContent = formatTime(elapsedTime);
}


// Start button

startBtn.addEventListener("click", function () {

    if (timerInterval !== null) {
        return;
    }

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(updateDisplay, 100);

});


// Pause button

pauseBtn.addEventListener("click", function () {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;

    }

});


// Lap button

lapBtn.addEventListener("click", function () {

    if (elapsedTime === 0) {
        return;
    }

    lapNumber++;

    const lapItem = document.createElement("li");

    lapItem.innerHTML = `
        <span>Lap ${lapNumber}</span>
        <span>${formatTime(elapsedTime)}</span>
    `;

    lapList.appendChild(lapItem);

});


// Reset button

resetBtn.addEventListener("click", function () {

    clearInterval(timerInterval);

    timerInterval = null;

    startTime = 0;

    elapsedTime = 0;

    lapNumber = 0;

    display.textContent = "00:00:00";

    lapList.innerHTML = "";

});