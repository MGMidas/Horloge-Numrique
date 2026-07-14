const heures = document.getElementById("heures");
const minutes = document.getElementById("minutes");
const secondes = document.getElementById("secondes");
const ampm = document.getElementById("ampm");

function updateClock(){
    let h = new Date().getHours();
    let m = new Date().getMinutes();
    let s = new Date().getSeconds();

    let ampmText = h >= 12 ? "PM" : "AM";

    h = h % 12;
    if (h === 0) h = 12;

    heures.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    secondes.textContent = String(s).padStart(2, "0");
    ampm.textContent = ampmText;
}

updateClock();
setInterval(updateClock, 1000);