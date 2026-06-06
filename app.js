const API_KEY = "d6c8db7da6f2b6fffee30106409bca86";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("weatherIcon");

const loader = document.getElementById("loader");
const errorBox = document.getElementById("error");
const card = document.getElementById("weatherCard");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") getWeather();
});

function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove("hidden");
    card.classList.add("hidden");
}

function showLoader() {
    loader.classList.remove("hidden");
    errorBox.classList.add("hidden");
    card.classList.add("hidden");
}

function hideLoader() {
    loader.classList.add("hidden");
}

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError("Введите город");
        return;
    }

    showLoader();

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`
        );

        const data = await res.json();

        if (data.cod != 200) {
            showError(data.message || "Город не найден");
            hideLoader();
            return;
        }

        cityName.textContent = data.name;
        temperature.textContent = `Температура: ${data.main.temp}°C`;
        description.textContent = `Состояние: ${data.weather[0].description}`;
        humidity.textContent = `Влажность: ${data.main.humidity}%`;
        wind.textContent = `Ветер: ${data.wind.speed} м/с`;

        icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        card.classList.remove("hidden");
        errorBox.classList.add("hidden");

    } catch (e) {
        showError("Ошибка сети");
    } finally {
        hideLoader();
    }
}