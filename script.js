const soil = document.getElementById("soil");
const temp = document.getElementById("temp");
const hum = document.getElementById("hum");
const light = document.getElementById("light");
const rain = document.getElementById("rain");

const pumpButton = document.getElementById("pumpButton");
const resetButton = document.getElementById("resetButton");

let pumpOn = false;
let pumpTimer;

function updateDashboard() {
    const s = Number(soil.value);
    const t = Number(temp.value);
    const h = Number(hum.value);
    const l = Number(light.value);
    const r = Number(rain.value);

    const soilDryness = 100 - s;

    const tempFactor = Math.max(
        0, Math.min(100, ((t - 19) / 16) * 100)
    );

    const wri = Math.round(
        0.60 * soilDryness +
        0.20 * tempFactor +
        0.10 * l +
        0.10 * r
    );

    document.getElementById("soilValue").textContent = s + "%";
    document.getElementById("tempValue").textContent = t + " °C";
    document.getElementById("humValue").textContent = h + "%";

    document.getElementById("lightValue").textContent =
        l === 100 ? "Bright" : "Dark";

    document.getElementById("rainValue").textContent =
        r === 100 ? "No Rain" : "Detected";

    document.getElementById("wriValue").textContent = wri + "%";

    let status;
    let color;

    if (wri < 34) {
        status = "Low Water Requirement";
        color = "#4ade80";
    } else if (wri < 67) {
        status = "Moderate Water Requirement";
        color = "#facc15";
    } else {
        status = "High Water Requirement";
        color = "#ef4444";
    }

    document.getElementById("waterStatus").textContent = status;
    document.getElementById("waterStatus").style.color = color;

    document.getElementById("gauge").style.background =
        `conic-gradient(${color} ${wri}%, #315744 ${wri}%)`;
}

function setPump(state) {
    clearTimeout(pumpTimer);

    pumpOn = state;

    document.getElementById("pumpValue").textContent =
        pumpOn ? "ON" : "OFF";

    pumpButton.textContent =
        pumpOn ? "Turn Pump OFF" : "Turn Pump ON";

    pumpButton.style.background =
        pumpOn ? "#ef4444" : "#4ade80";

    if (pumpOn) {
        pumpTimer = setTimeout(() => setPump(false), 120000);
    }
}

pumpButton.addEventListener("click", () => {
    setPump(!pumpOn);
});

resetButton.addEventListener("click", () => {
    soil.value = 35;
    temp.value = 30;
    hum.value = 65;
    light.value = 100;
    rain.value = 100;

    setPump(false);
    updateDashboard();
});

[soil, temp, hum, light, rain].forEach(element => {
    element.addEventListener("input", updateDashboard);
});

updateDashboard();