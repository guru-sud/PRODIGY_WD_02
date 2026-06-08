let ms = 0;
let sec = 0;
let min = 0;
let hr = 0;
let timer = null;

function startStopwatch() {
    if (timer !== null) return;

    timer = setInterval(() => {
        ms++;

        if (ms === 100) {
            ms = 0;
            sec++;
        }

        if (sec === 60) {
            sec = 0;
            min++;
        }

        if (min === 60) {
            min = 0;
            hr++;
        }

        document.getElementById("display").innerText =
            `${String(hr).padStart(2, '0')}:` +
            `${String(min).padStart(2, '0')}:` +
            `${String(sec).padStart(2, '0')}:` +
            `${String(ms).padStart(2, '0')}`;
    }, 10);
}

function pauseStopwatch() {
    clearInterval(timer);
    timer = null;
}

function resetStopwatch() {
    clearInterval(timer);
    timer = null;

    ms = 0;
    sec = 0;
    min = 0;
    hr = 0;

    document.getElementById("display").innerText =
        "00:00:00:00";

    document.getElementById("laps").innerHTML = "";
}

function lapTime() {
    let li = document.createElement("li");
    li.innerText = document.getElementById("display").innerText;
    document.getElementById("laps").appendChild(li);
}