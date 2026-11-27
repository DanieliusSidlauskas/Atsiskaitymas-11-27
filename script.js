// const api = "https://proxy.cors.dev/https://api.meteo.lt/v1/places";

// const cities = ["vilnius", "kaunas", "klaipeda", "siauliai", "panevezys", "alytus"];
// let savedCities = JSON.parse(localStorage.getItem("savedCities")) || [];

// const input = document.getElementById("city");
// const error = document.getElementById("error");
// const day = document.getElementById("day");
// const main = document.getElementById("mainCities");
// const added = document.getElementById("addedCities");

// const conditions = {
//     "clear": ["Giedra", "01d"],
//     "partly-cloudy": ["Mažai debesuota", "02d"],
//     "cloudy-with-sunny-intervals": ["Su pragiedruliais", "03d"],
//     "cloudy": ["Debesuota", "04d"],
//     "light-rain": ["Silpnas lietus", "10d"],
//     "rain": ["Lietus", "10d"],
//     "heavy-rain": ["Smarkus lietus", "09d"],
//     "light-snow": ["Silpnas sniegas", "13d"],
//     "snow": ["Sniegas", "13d"],
//     "heavy-snow": ["Smarkus sniegas", "13d"],
//     "light-sleet": ["Silpna šlapdriba", "13d"],
//     "sleet": ["Šlapdriba", "13d"],
//     "fog": ["Rūkas", "50d"],
//     "freezing-rain": ["Lijundra", "13d"],
//     "hail": ["Kruša", "13d"],
//     "thunder": ["Perkūnija", "11d"],
//     "isolated-thunderstorms": ["Perkūnija", "11d"],
//     "thunderstorms": ["Perkūnija", "11d"],
//     "heavy-rain-with-thunderstorms": ["Liūtis su perkūnija", "11d"]
// };

// function addElement(parent, tag, text) {
//     const element = document.createElement(tag);
//     element.textContent = text;
//     parent.appendChild(element);
//     return element;
// }

// async function showWeather(city, container, removable) {
//     const response = await fetch(api + "/" + city + "/forecasts/long-term");

//     if (!response.ok) {
//         throw new Error("Nepavyko gauti duomenų");
//     }

//     const data = await response.json();

//     const date = new Date();
//     date.setDate(date.getDate() + Number(day.value));

//     let weather = null;
//     let difference = Infinity;

//     for (let item of data.forecastTimestamps) {
//         const time = new Date(item.forecastTimeUtc.replace(" ", "T") + "Z");

//         if (time.toDateString() === date.toDateString()) {
//             if (Math.abs(time - date) < difference) {
//                 weather = item;
//                 difference = Math.abs(time - date);
//             }
//         }
//     }

//     const card = document.createElement("div");
//     card.className = "card";

//     addElement(card, "h3", data.place.name);

//     if (weather) {
//         addElement(card, "p", "Temperatūra: " + weather.airTemperature + " °C");
//         addElement(card, "p", "Juntamoji temperatūra: " + weather.feelsLikeTemperature + " °C");

//         const condition = conditions[weather.conditionCode] || ["Nežinoma", ""];

//         if (condition[1] !== "") {
//             const img = document.createElement("img");
//             img.src = "https://openweathermap.org/img/wn/" + condition[1] + ".png";
//             img.alt = condition[0];
//             card.appendChild(img);
//         }

//         addElement(card, "p", "Oro sąlygos: " + condition[0]);
//     } else {
//         addElement(card, "p", "Prognozės nėra");
//     }

//     if (removable) {
//         localStorage.setItem("weather-" + city, JSON.stringify(data));

//         const button = addElement(card, "button", "Pašalinti");
//         button.className = "remove";

//         button.onclick = function () {
//             savedCities.splice(savedCities.indexOf(city), 1);
//             localStorage.setItem("savedCities", JSON.stringify(savedCities));
//             localStorage.removeItem("weather-" + city);
//             card.remove();
//         };
//     }

//     container.appendChild(card);
// }

// async function showCities() {
//     main.textContent = "";
//     added.textContent = "";

//     try {
//         for (let city of cities) {
//             await showWeather(city, main, false);
//         }

//         for (let city of savedCities) {
//             await showWeather(city, added, true);
//         }
//     } catch {
//         error.textContent = "Nepavyko gauti orų duomenų";
//     }
// }

// document.getElementById("form").onsubmit = async function (event) {
//     event.preventDefault();

//     const name = input.value.trim().toLowerCase();
//     error.textContent = "";

//     if (name === "") {
//         error.textContent = "Įveskite miesto pavadinimą";
//         return;
//     }

//     try {
//         const response = await fetch(api);
//         const places = await response.json();

//         const city = places.find(place =>
//             place.name.toLowerCase() === name || place.code === name
//         );

//         if (!city) {
//             error.textContent = "Tokio miesto nėra";
//             return;
//         }

//         if (cities.includes(city.code) || savedCities.includes(city.code)) {
//             error.textContent = "Toks miestas jau pridėtas";
//             return;
//         }

//         await showWeather(city.code, added, true);

//         savedCities.push(city.code);
//         localStorage.setItem("savedCities", JSON.stringify(savedCities));
//         input.value = "";
//     } catch {
//         error.textContent = "Nepavyko gauti duomenų";
//     }
// };

// day.onchange = showCities;

// showCities();










































// API adresas, iš kurio gauname orų duomenis
const api = "https://proxy.cors.dev/https://api.meteo.lt/v1/places";

// Pagrindinių miestų masyvas
const cities = ["vilnius", "kaunas", "klaipeda", "siauliai", "panevezys", "alytus"];

// Gauname anksčiau išsaugotus miestus, jeigu jų nėra - sukuriame tuščią masyvą
let savedCities = JSON.parse(localStorage.getItem("savedCities")) || [];

// Gauname HTML elementus pagal jų ID
const input = document.getElementById("city");
const error = document.getElementById("error");
const day = document.getElementById("day");
const main = document.getElementById("mainCities");
const added = document.getElementById("addedCities");

// Oro sąlygų vertimai ir paveikslėlių kodai
const conditions = {
    "clear": ["Giedra", "01d"],
    "partly-cloudy": ["Mažai debesuota", "02d"],
    "cloudy-with-sunny-intervals": ["Su pragiedruliais", "03d"],
    "cloudy": ["Debesuota", "04d"],
    "light-rain": ["Silpnas lietus", "10d"],
    "rain": ["Lietus", "10d"],
    "heavy-rain": ["Smarkus lietus", "09d"],
    "light-snow": ["Silpnas sniegas", "13d"],
    "snow": ["Sniegas", "13d"],
    "heavy-snow": ["Smarkus sniegas", "13d"],
    "light-sleet": ["Silpna šlapdriba", "13d"],
    "sleet": ["Šlapdriba", "13d"],
    "fog": ["Rūkas", "50d"],
    "freezing-rain": ["Lijundra", "13d"],
    "hail": ["Kruša", "13d"],
    "thunder": ["Perkūnija", "11d"],
    "isolated-thunderstorms": ["Perkūnija", "11d"],
    "thunderstorms": ["Perkūnija", "11d"],
    "heavy-rain-with-thunderstorms": ["Liūtis su perkūnija", "11d"]
};

// Funkcija HTML elementams kurti
function addElement(parent, tag, text) {

    // Sukuriame naują HTML elementą
    const element = document.createElement(tag);

    // Įrašome tekstą į elementą
    element.textContent = text;

    // Pridedame elementą prie nurodyto tėvinio elemento
    parent.appendChild(element);

    // Grąžiname sukurtą elementą
    return element;
}

// Funkcija miesto orų kortelei sukurti
// city - miesto kodas
// container - vieta, kur bus rodoma kortelė
// removable - ar galima pašalinti miestą
async function showWeather(city, container, removable) {

    // Siunčiame užklausą į API
    const response = await fetch(api + "/" + city + "/forecasts/long-term");

    // Tikriname, ar užklausa buvo sėkminga
    if (!response.ok) {
        throw new Error("Nepavyko gauti duomenų");
    }

    // Gautus JSON duomenis paverčiame JavaScript objektu
    const data = await response.json();

    // Gauname dabartinę datą ir laiką
    const date = new Date();

    // Pridedame 0 dienų, jeigu pasirinkta šiandien,
    // arba 1 dieną, jeigu pasirinkta rytoj
    date.setDate(date.getDate() + Number(day.value));

    // Kintamasis pasirinktai prognozei saugoti
    let weather = null;

    // Pradinis laiko skirtumas yra begalybė
    let difference = Infinity;

    // Pereiname per visas gautas orų prognozes
    for (let item of data.forecastTimestamps) {

        // API pateiktą laiką paverčiame datos objektu
        // Z nurodo, kad laikas pateiktas UTC formatu
        const time = new Date(item.forecastTimeUtc.replace(" ", "T") + "Z");

        // Tikriname, ar prognozės data sutampa su pasirinkta diena
        if (time.toDateString() === date.toDateString()) {

            // Ieškome prognozės, kurios laikas yra artimiausias pasirinktam laikui
            if (Math.abs(time - date) < difference) {

                // Išsaugome artimiausią prognozę
                weather = item;

                // Atnaujiname mažiausią laiko skirtumą
                difference = Math.abs(time - date);
            }
        }
    }

    // Sukuriame div elementą miesto kortelei
    const card = document.createElement("div");

    // Priskiriame CSS klasę
    card.className = "card";

    // Kortelėje parodome miesto pavadinimą
    addElement(card, "h3", data.place.name);

    // Tikriname, ar radome orų prognozę
    if (weather) {

        // Parodome oro temperatūrą
        addElement(card, "p", "Temperatūra: " + weather.airTemperature + " °C");

        // Parodome juntamąją temperatūrą
        addElement(card, "p", "Juntamoji temperatūra: " + weather.feelsLikeTemperature + " °C");

        // Gauname oro sąlygų vertimą ir paveikslėlio kodą
        // Jeigu tokio kodo nėra, naudojame reikšmę "Nežinoma"
        const condition = conditions[weather.conditionCode] || ["Nežinoma", ""];

        // Tikriname, ar yra paveikslėlio kodas
        if (condition[1] !== "") {

            // Sukuriame paveikslėlio elementą
            const img = document.createElement("img");

            // Nurodome paveikslėlio adresą
            img.src = "https://openweathermap.org/img/wn/" + condition[1] + ".png";

            // Nurodome alternatyvų paveikslėlio tekstą
            img.alt = condition[0];

            // Pridedame paveikslėlį prie kortelės
            card.appendChild(img);
        }

        // Parodome oro sąlygas lietuviškai
        addElement(card, "p", "Oro sąlygos: " + condition[0]);

    } else {

        // Jeigu prognozės neradome, parodome pranešimą
        addElement(card, "p", "Prognozės nėra");
    }

    // Tikriname, ar miestą galima pašalinti
    if (removable) {

        // Išsaugome miesto orų duomenis naršyklėje
        localStorage.setItem("weather-" + city, JSON.stringify(data));

        // Sukuriame pašalinimo mygtuką
        const button = addElement(card, "button", "Pašalinti");

        // Priskiriame mygtukui CSS klasę
        button.className = "remove";

        // Funkcija vykdoma paspaudus pašalinimo mygtuką
        button.onclick = function () {

            // Surandame miesto vietą masyve ir jį pašaliname
            savedCities.splice(savedCities.indexOf(city), 1);

            // Išsaugome atnaujintą miestų masyvą
            localStorage.setItem("savedCities", JSON.stringify(savedCities));

            // Pašaliname išsaugotus miesto orų duomenis
            localStorage.removeItem("weather-" + city);

            // Pašaliname kortelę iš puslapio
            card.remove();
        };
    }

    // Pridedame kortelę į nurodytą HTML elementą
    container.appendChild(card);
}

// Funkcija visiems miestams atvaizduoti
async function showCities() {

    // Išvalome pagrindinių miestų korteles
    main.textContent = "";

    // Išvalome pridėtų miestų korteles
    added.textContent = "";

    // Bandome gauti ir atvaizduoti orų duomenis
    try {

        // Pereiname per pagrindinių miestų masyvą
        for (let city of cities) {

            // Sukuriame kortelę be pašalinimo mygtuko
            await showWeather(city, main, false);
        }

        // Pereiname per pridėtų miestų masyvą
        for (let city of savedCities) {

            // Sukuriame kortelę su pašalinimo mygtuku
            await showWeather(city, added, true);
        }

    } catch {

        // Jeigu įvyko klaida, parodome pranešimą
        error.textContent = "Nepavyko gauti orų duomenų";
    }
}

// Funkcija vykdoma pateikus miesto pridėjimo formą
document.getElementById("form").onsubmit = async function (event) {

    // Sustabdome automatinį puslapio persikrovimą
    event.preventDefault();

    // Gauname įvestą miesto pavadinimą,
    // pašaliname nereikalingus tarpus ir sumažiname raides
    const name = input.value.trim().toLowerCase();

    // Išvalome ankstesnį klaidos pranešimą
    error.textContent = "";

    // Tikriname, ar įvesties laukelis nėra tuščias
    if (name === "") {
        error.textContent = "Įveskite miesto pavadinimą";

        // Sustabdome funkcijos vykdymą
        return;
    }

    try {

        // Gauname visų API esančių vietovių sąrašą
        const response = await fetch(api);

        // Paverčiame gautus duomenis JavaScript masyvu
        const places = await response.json();

        // Ieškome miesto pagal pavadinimą arba kodą
        const city = places.find(place =>
            place.name.toLowerCase() === name || place.code === name
        );

        // Jeigu miesto neradome, parodome klaidą
        if (!city) {
            error.textContent = "Tokio miesto nėra";
            return;
        }

        // Tikriname, ar miestas jau yra viename iš masyvų
        if (cities.includes(city.code) || savedCities.includes(city.code)) {
            error.textContent = "Toks miestas jau pridėtas";
            return;
        }

        // Sukuriame naujo miesto kortelę
        await showWeather(city.code, added, true);

        // Pridedame miesto kodą į išsaugotų miestų masyvą
        savedCities.push(city.code);

        // Išsaugome atnaujintą masyvą naršyklėje
        localStorage.setItem("savedCities", JSON.stringify(savedCities));

        // Išvalome įvesties laukelį
        input.value = "";

    } catch {

        // Jeigu įvyko klaida, parodome pranešimą
        error.textContent = "Nepavyko gauti duomenų";
    }
};

// Pakeitus pasirinktą dieną, atnaujiname visas korteles
day.onchange = showCities;

// Užkrauname miestų korteles atidarius puslapį
showCities();