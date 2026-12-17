
async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const message = document.getElementById("message");

    if (!city) {
        message.innerText = "Please enter a city name!";
        return;
    }

    try {
        message.innerText = "Loading weather...";

        // STEP 1: Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search city");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const place = geoData.results[0];

        const latitude = place.latitude;
        const longitude = place.longitude;

        // STEP 2: Fetch weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather");
        }

        const weatherData = await weatherResponse.json();

        // STEP 3: Extract JSON data
        const current = weatherData.current;

        const temperature = current.temperature_2m;
        const humidity = current.relative_humidity_2m;
        const wind = current.wind_speed_10m;
        const feels = current.apparent_temperature;
        const code = current.weather_code;

        // STEP 4: Weather description
        const conditions = {
            0: "Clear Sky ☀️",
            1: "Mainly Clear 🌤",
            2: "Partly Cloudy ⛅",
            3: "Cloudy ☁️",
            45: "Foggy 🌫",
            48: "Foggy 🌫",
            51: "Light Drizzle 🌦",
            61: "Light Rain 🌧",
            63: "Moderate Rain 🌧",
            65: "Heavy Rain 🌧",
            71: "Snowfall ❄️",
            80: "Rain Showers 🌦",
            95: "Thunderstorm ⛈"
        };

        const condition = conditions[code] || "Weather Updated";

        // STEP 5: Display weather on webpage
        document.getElementById("city").innerText =
            place.name + ", " + (place.country || "");

        document.getElementById("temperature").innerText =
            temperature + " °C";

        document.getElementById("humidity").innerText = humidity;
        document.getElementById("wind").innerText = wind;
        document.getElementById("feels").innerText = feels;

        document.getElementById("condition").innerText = condition;

        message.innerText = "";

    } catch (error) {

        message.innerText = error.message;

    }
}

// Search when Enter key is pressed
document.getElementById("cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
