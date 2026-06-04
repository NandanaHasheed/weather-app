const apiKey = "1d16aec6af034aa9acb131805260406";

let stormActive = false;

/* WEATHER BY CITY */
async function getWeather() {
    const city = document.getElementById("city").value;
    if (!city) return;

    fetchWeather(`q=${city}`);
}

/* LOCATION WEATHER */
function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(pos => {
        fetchWeather(`q=${pos.coords.latitude},${pos.coords.longitude}`);
    });
}

/* FETCH WEATHER */
async function fetchWeather(query) {

    document.getElementById("weather").innerHTML = "Loading...";

    const url =
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&${query}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
        document.getElementById("weather").innerHTML = data.error.message;
        return;
    }

    document.getElementById("weather").innerHTML = `
        <h2>${data.location.name}</h2>
        <img src="${data.current.condition.icon}">
        <p>${data.current.temp_c}°C</p>
        <p>${data.current.condition.text}</p>
    `;

    applyEffects(data.current.condition.text);
}

/* 🌦️ EFFECT ENGINE */
function applyEffects(condition) {

    resetEffects();
    condition = condition.toLowerCase();

    if (condition.includes("rain") || condition.includes("drizzle")) {
        createRain();
        startStorm();
    }

    else if (condition.includes("cloud")) {
        createFog();
    }
}

/* 🌧️ RAIN */
function createRain() {
    const c = document.getElementById("rain-container");
    c.innerHTML = "";

    for (let i = 0; i < 70; i++) {
        let d = document.createElement("div");
        d.className = "raindrop";
        d.style.left = Math.random() * 100 + "vw";
        d.style.animationDuration = (Math.random() * 0.8 + 0.5) + "s";
        c.appendChild(d);
    }
}

/* 🌫️ FOG */
function createFog() {
    document.getElementById("fog").innerHTML =
        `<div class="fog-layer"></div>`;
}

/* ⚡ STORM */
function startStorm() {

    stormActive = true;
    const flash = document.getElementById("flash");
    const thunder = document.getElementById("thunder");

    function loop() {
        if (!stormActive) return;

        flash.style.opacity = 0.8;
        thunder.play();

        setTimeout(() => flash.style.opacity = 0, 120);

        document.body.style.transform = "translateX(-2px)";
        setTimeout(() => document.body.style.transform = "translateX(2px)", 80);
        setTimeout(() => document.body.style.transform = "translateX(0)", 160);

        setTimeout(loop, Math.random() * 3500);
    }

    loop();
}

/* RESET */
function resetEffects() {
    stormActive = false;
    document.getElementById("rain-container").innerHTML = "";
    document.getElementById("fog").innerHTML = "";
    document.body.style.transform = "none";
}

/* ENTER KEY */
document.addEventListener("keydown", e => {
    if (e.key === "Enter") getWeather();
});