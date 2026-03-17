let seconds = 0;
let minutes = 0;
let hours = 0;
let timer;

function updateDisplay() {
  document.getElementById("display").innerText =
    `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
}

function start() {
  if (!timer) {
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
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}
let laps = [];

function lap() {
  const current = `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
  laps.push(current);
  document.getElementById("laps").innerHTML = laps.join("<br>");
}
async function checkSystemClock() {
    const response = await fetch("https://worldtimeapi.org/api/timezone/Europe/Istanbul");
    const data = await response.json();
    const serverTime = new Date(data.utc_datetime).getTime();
    const localTime = Date.now();
    const diff = Math.floor((localTime - serverTime) / 1000);
    
    document.getElementById("clockDiff").innerText =
      `Sistem saatiniz ${diff} saniye ${diff > 0 ? "ileri" : "geride"}.`;
  }
