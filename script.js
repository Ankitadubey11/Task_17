
// Get HTML elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

// Function to get weather information
async function getWeather() {

    // Get city name from input box
    const city = cityInput.value.trim();

    // Check if input is empty
    if (city === "") {
        weatherResult.innerHTML = "<p>Please enter a city name!</p>";
        return;
    }

    try {

        weatherResult.innerHTML = "<p>Loading weather...</p>";

        // Search for city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        // Check if city exists
        if (!geoData.results || geoData.results.length === 0) {
            weatherResult.innerHTML = "<p>City not found! Try another city.</p>";
            return;
        }

        // Get latitude and longitude
        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Get weather data
      const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;
        const daily = weatherData.daily;
        // Weather condition and icon
        let condition = "";
        let icon = "";

        const code = current.weather_code;

        if (code === 0) {
            condition = "Clear Sky";
            icon = "☀️";
        } 
        else if (code <= 3) {
            condition = "Partly Cloudy";
            icon = "⛅";
        } 
        else if (code === 45 || code === 48) {
            condition = "Foggy";
            icon = "🌫️";
        } 
        else if (code >= 51 && code <= 67) {
            condition = "Rainy";
            icon = "🌧️";
        } 
        else if (code >= 71 && code <= 86) {
            condition = "Snowy";
            icon = "❄️";
        } 
        else if (code >= 95) {
            condition = "Thunderstorm";
            icon = "⛈️";
        } 
        else {
            condition = "Cloudy";
            icon = "☁️";
        }

        // Display weather information
       
// Display weather information
weatherResult.innerHTML = `
    <h2>${location.name}, ${location.country}</h2>

    <h1>${icon}</h1>

    <h2>${current.temperature_2m} °C</h2>

    <p>${condition}</p>

    <div class="weather-info">
        <p>💧 Humidity: ${current.relative_humidity_2m}%</p>
        <p>💨 Wind Speed: ${current.wind_speed_10m} km/h</p>
    </div>

    <h2>3-Day Forecast</h2>

    <div class="forecast-container">

        ${daily.time.map((date, index) => `
            <div class="forecast-card">

                <h3>${new Date(date + "T00:00:00").toDateString()}</h3>

                <p>🌡️ Max: ${daily.temperature_2m_max[index]}°C</p>

                <p>❄️ Min: ${daily.temperature_2m_min[index]}°C</p>

            </div>
        `).join("")}

    </div>
`;


    } catch (error) {

        weatherResult.innerHTML =
            "<p>Something went wrong! Please check your internet connection.</p>";

        console.log(error);
    }
}

// Search button click event
searchBtn.addEventListener("click", getWeather);

// Search using Enter key
cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
