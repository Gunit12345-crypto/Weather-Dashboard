// ===============================
// Weather Dashboard
// ===============================

const API_KEY = "e1d14bae9c0b4664b6c45159260107";

// ===============================
// Input Elements
// ===============================

const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-btn");

// ===============================
// Weather Elements
// ===============================

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weather-icon");

const loadingMessage = document.getElementById("loading-message");
const weatherError = document.getElementById("weather-error");

// ===============================
// Event Listeners
// ===============================

searchButton.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        getWeather();

    }

});

// ===============================
// Fetch Weather
// ===============================

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        weatherError.textContent = "Please enter a city.";

        return;

    }

    weatherError.textContent = "";
    loadingMessage.textContent = "Loading weather...";

    try {

        const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`
        );

        if (!response.ok) {

            throw new Error();

        }

        const data = await response.json();

        displayCurrentWeather(data);

        displayForecast(data);

        loadingMessage.textContent = "";

    }

    catch (error) {

        loadingMessage.textContent = "";

        weatherError.textContent =
            "City not found. Please enter a valid city.";

        console.error(error);

    }

}

// ===============================
// Current Weather
// ===============================

function displayCurrentWeather(data) {

    cityName.textContent =
        `${data.location.name}, ${data.location.country}`;

    temperature.textContent =
        `${data.current.temp_c}°C`;

    condition.textContent =
        data.current.condition.text;

    humidity.textContent =
        `${data.current.humidity}%`;

    wind.textContent =
        `${data.current.wind_kph} km/h`;

    pressure.textContent =
        `${data.current.pressure_mb} hPa`;

    weatherIcon.src =
        "https:" + data.current.condition.icon;

    // Change Background
    changeBackground(data.current.condition.text);

}

// ===============================
// Forecast
// ===============================

function displayForecast(data) {

    const forecastContainer =
        document.getElementById("forecast-container");

    forecastContainer.innerHTML = "";

    data.forecast.forecastday.forEach(day => {

        const card = `

        <div class="forecast-card">

            <h3>${day.date}</h3>

            <img
                src="https:${day.day.condition.icon}"
                alt="Weather Icon">

            <h2>${day.day.avgtemp_c}°C</h2>

            <p>${day.day.condition.text}</p>

        </div>

        `;

        forecastContainer.innerHTML += card;

    });

}

// ===============================
// Dynamic Background
// ===============================

function changeBackground(weather) {

    weather = weather.toLowerCase();

    if (weather.includes("sun")) {

        document.body.style.background =
            "linear-gradient(135deg,#FDB813,#FFEE58)";

    }

    else if (weather.includes("cloud")) {

        document.body.style.background =
            "linear-gradient(135deg,#95A5A6,#BDC3C7)";

    }

    else if (weather.includes("rain")) {

        document.body.style.background =
            "linear-gradient(135deg,#2C3E50,#4CA1AF)";

    }

    else if (weather.includes("snow")) {

        document.body.style.background =
            "linear-gradient(135deg,#E0EAFC,#CFDEF3)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#4A90E2,#8F7CEB)";

    }

}