const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const weatherCard = document.getElementById("weatherCard");
const message = document.getElementById("message");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");

const weatherIcon = document.getElementById("weatherIcon");


// Get weather data

async function getWeather(latitude, longitude, city) {

    try {

        message.textContent = "Loading weather...";

        const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather data could not be fetched");
        }

        const data = await response.json();

        const current = data.current;

        cityName.textContent = city;

        temperature.textContent =
            Math.round(current.temperature_2m) + "°C";

        feelsLike.textContent =
            Math.round(current.apparent_temperature) + "°C";

        humidity.textContent =
            current.relative_humidity_2m + "%";

        wind.textContent =
            current.wind_speed_10m + " km/h";

        description.textContent =
            getWeatherDescription(current.weather_code);

        weatherIcon.textContent =
            getWeatherIcon(current.weather_code);

        weatherCard.classList.add("show");

        message.textContent = "";

    } catch (error) {

        message.textContent =
            "Unable to get weather data. Please try again.";

        weatherCard.classList.remove("show");

        console.error(error);
    }
}


// Search city

async function searchCity() {

    const city = cityInput.value.trim();

    if (city === "") {

        message.textContent =
            "Please enter a city name.";

        return;
    }

    try {

        message.textContent = "Finding city...";

        const url =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City search failed");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {

            message.textContent =
                "City not found. Please enter another city.";

            weatherCard.classList.remove("show");

            return;
        }

        const location = data.results[0];

        await getWeather(
            location.latitude,
            location.longitude,
            location.name
        );

    } catch (error) {

        message.textContent =
            "Something went wrong. Please try again.";

        console.error(error);
    }
}


// Use current location

function getMyLocation() {

    if (!navigator.geolocation) {

        message.textContent =
            "Geolocation is not supported by your browser.";

        return;
    }

    message.textContent =
        "Getting your location...";

    navigator.geolocation.getCurrentPosition(

        async function(position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;

            await getWeather(
                latitude,
                longitude,
                "My Location"
            );
        },

        function() {

            message.textContent =
                "Unable to access your location.";

        }
    );
}


// Weather description

function getWeatherDescription(code) {

    if (code === 0) {
        return "Clear sky";
    }

    if (code === 1 || code === 2) {
        return "Partly cloudy";
    }

    if (code === 3) {
        return "Cloudy";
    }

    if (code === 45 || code === 48) {
        return "Foggy";
    }

    if (code >= 51 && code <= 57) {
        return "Drizzle";
    }

    if (code >= 61 && code <= 67) {
        return "Rain";
    }

    if (code >= 71 && code <= 77) {
        return "Snow";
    }

    if (code >= 80 && code <= 82) {
        return "Rain showers";
    }

    if (code >= 95) {
        return "Thunderstorm";
    }

    return "Unknown";
}


// Weather icon

function getWeatherIcon(code) {

    if (code === 0) {
        return "☀️";
    }

    if (code === 1 || code === 2) {
        return "⛅";
    }

    if (code === 3) {
        return "☁️";
    }

    if (code === 45 || code === 48) {
        return "🌫️";
    }

    if (code >= 51 && code <= 57) {
        return "🌦️";
    }

    if (code >= 61 && code <= 67) {
        return "🌧️";
    }

    if (code >= 71 && code <= 77) {
        return "❄️";
    }

    if (code >= 80 && code <= 82) {
        return "🌦️";
    }

    if (code >= 95) {
        return "⛈️";
    }

    return "🌤️";
}


// Search button

searchBtn.addEventListener("click", searchCity);


// Location button

locationBtn.addEventListener("click", getMyLocation);


// Press Enter to search

cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchCity();

    }

});