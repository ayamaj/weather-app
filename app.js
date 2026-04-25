const API_KEY = "b64bf0de26d60da45fd7317f8557588e";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function getWeatherFetch(city) {
    const url = `${BASE_URL}?appid=${API_KEY}&q=${city}&units=metric&lang=fr`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log("===== FETCH =====");
            console.log("Description :", data.weather[0].description);
            console.log("Température :", data.main.temp);
            console.log("Humidité :", data.main.humidity);
        })
        .catch(err => console.error(err));
}

const axios = require("axios");

function getWeatherAxios(city) {
    const url = `${BASE_URL}?appid=${API_KEY}&q=${city}&units=metric&lang=fr`;

    axios.get(url)
        .then(response => {
            const data = response.data;

            console.log("===== AXIOS =====");
            console.log("Description :", data.weather[0].description);
            console.log("Température :", data.main.temp);
            console.log("Humidité :", data.main.humidity);
        })
        .catch(err => console.error(err.message));
}

getWeatherFetch("Sousse");
getWeatherAxios("Sousse");