// OpenWeatherMap API key
const API_KEY = "3c32a2f3d5e9f130dee610554856214e";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const DEFAULT_CITY = "Bishkek";

const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const button = document.getElementById("search-btn");
const cityEl = document.getElementById("weather-city");
const tempEl = document.getElementById("weather-temp");
const descEl = document.getElementById("weather-desc");
const iconEl = document.getElementById("weather-icon");
const humidityEl = document.getElementById("weather-humidity");
const windEl = document.getElementById("weather-wind");
const errorEl = document.getElementById("error");

function setLoading() {
  button.disabled = true;
  errorEl.hidden = true;
  cityEl.textContent = "—";
  tempEl.textContent = "Loading...";
  descEl.textContent = "—";
  iconEl.hidden = true;
  humidityEl.textContent = "";
  windEl.textContent = "";
}

function showWeather(data) {
  cityEl.textContent = `${data.name}, ${data.sys.country}`;
  tempEl.textContent = `${Math.round(data.main.temp)}°C`;
  descEl.textContent = data.weather[0].description;
  iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  iconEl.alt = data.weather[0].description;
  iconEl.hidden = false;
  humidityEl.textContent = `Humidity: ${data.main.humidity}%`;
  windEl.textContent = `Wind: ${Math.round(data.wind.speed)} m/s`;
}

function showError(message) {
  cityEl.textContent = "—";
  tempEl.textContent = "Error.";
  descEl.textContent = "—";
  iconEl.hidden = true;
  humidityEl.textContent = "";
  windEl.textContent = "";
  errorEl.textContent = message;
  errorEl.hidden = false;
}

async function getWeather(city) {
  const trimmed = city.trim();
  if (!trimmed) {
    showError("Please enter a city name.");
    return;
  }

  setLoading();

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(trimmed)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (response.status === 404) {
      throw new Error("City not found. Please try again.");
    }
    if (response.status === 401) {
      throw new Error("Invalid API key. Check script.js.");
    }
    if (!response.ok) {
      throw new Error("Failed to load weather. Please try again.");
    }

    const data = await response.json();
    showWeather(data);
  } catch (error) {
    showError(error.message || "Failed to load weather. Please try again.");
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  getWeather(input.value);
});

// Load the default city on page open
getWeather(DEFAULT_CITY);
