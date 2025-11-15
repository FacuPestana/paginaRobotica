import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

let firebaseConfig = {
    apiKey: "AIzaSyBDNBGGbSJU_OwBG2Hsoo8nUdO8oEV1MNY",
    authDomain: "huerta-acb96.firebaseapp.com",
    projectId: "huerta-acb96",
    storageBucket: "huerta-acb96.firebasestorage.app",
    messagingSenderId: "122591321361",
    appId: "1:122591321361:web:e3da43e5db30b45a0980b0",
    databaseURL: "https://huerta-acb96-default-rtdb.firebaseio.com/"
};

let app = initializeApp(firebaseConfig);
let db = getDatabase(app);

let tempRef = ref(db, 'datos/temperatura');
let humedadRef = ref(db, 'datos/humedadAire');
let sueloRef = ref(db, 'datos/humedadSuelo');


let tempValue = document.getElementById("tempValue");
let humedadValue = document.getElementById("humedadValue");
let sueloValue = document.getElementById("sueloValue");


let tempStatus = document.getElementById("tempStatus");
let humedadStatus = document.getElementById("humedadStatus");
let sueloStatus = document.getElementById("sueloStatus");



onValue(tempRef, (snapshot) => {
    let temperatura = snapshot.val();
    tempValue.textContent = `${temperatura} °C`;

    if (temperatura > 30) tempStatus.style.background = "red";
    else if (temperatura < 15) tempStatus.style.background = "lightblue";
    else tempStatus.style.background = "";
});


onValue(humedadRef, (snapshot) => {
    let humedad = snapshot.val();
    humedadValue.textContent = `${humedad} %`;


    if (humedad < 30) humedadStatus.style.background = "orange";
    else if (humedad > 70) humedadStatus.style.background = "blue";
    else humedadStatus.style.background = "";
});


onValue(sueloRef, (snapshot) => {
    let humedadSuelo = snapshot.val();
    sueloValue.textContent = `${humedadSuelo} %`;


    if (humedadSuelo < 40) sueloStatus.style.background = "brown";
    else sueloStatus.style.background = "";
});document.addEventListener("DOMContentLoaded", () => {
    const cityName = document.getElementById("cityName");
    const extTemp = document.getElementById("extTemp");
    const extWeather = document.getElementById("extWeather");

    function fetchWeather() {
        const url = "https://api.open-meteo.com/v1/forecast?latitude=-36.6767&longitude=-64.3699&current_weather=true";

        fetch(url)
            .then(r => r.json())
            .then(d => {
                const temp = d.current_weather.temperature;
                const code = d.current_weather.weathercode;

                cityName.textContent = "Toay, La Pampa";
                extTemp.textContent = temp.toFixed(1);
                extWeather.textContent = decodeWeather(code);
            })
            .catch(() => {
                cityName.textContent = "Error";
                extTemp.textContent = "--";
                extWeather.textContent = "No disponible";
            });
    }

    function decodeWeather(code) {
        const states = {
            0: "Despejado",
            1: "Mayormente despejado",
            2: "Parcialmente nublado",
            3: "Nublado",
            45: "Neblina",
            48: "Neblina con escarcha",
            51: "Llovizna ligera",
            53: "Llovizna moderada",
            55: "Llovizna intensa",
            61: "Lluvia ligera",
            63: "Lluvia moderada",
            65: "Lluvia intensa",
            71: "Nieve ligera",
            73: "Nieve moderada",
            75: "Nieve intensa",
            95: "Tormenta",
            96: "Tormenta con granizo",
            99: "Tormenta severa"
        };
        return states[code] || "";
    }

    fetchWeather();
    setInterval(fetchWeather, 300000);
});