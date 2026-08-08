const weatherApp = document.querySelector(".weatherApp");
const cityInput = document.querySelector(".city-input");
const card = document.querySelector(".card"); 
const apiKey="870a2db00dea6e28ae0fac22982cf945";

//main function which actually works 

weatherApp.addEventListener("submit",async event =>{
  event.preventDefault();
  const city= cityInput.value;

  if(city){
    try{
        const weatherData= await getWeatherData(city);
        displayWeatherData(weatherData);
    }
    catch(error){
        console.error(error);
        displayError(error.message);
    }
  }
  else{
    displayError("Please enter a city");
  }

});



async function getWeatherData(city){
    const apiUrl = 
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch(apiUrl);

    if(!response.ok){
        throw new Error("Could not fetch weather data");
    }
    return await response.json();
}



function displayWeatherData(data){
    const{
        name: city,
        main: {temp, humidity},
        weather: [{description, id}]
    } = data;

    card.textContent = "";
    const cityDisplay = document.createElement("h2");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;

    tempDisplay.textContent = 
    `${(temp - 273.15).toFixed(1)}°C`;

    humidityDisplay.textContent =
    `Humidity: ${humidity}%`;

    descDisplay.textContent =
    description;
    
    weatherEmoji.textContent =
    getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidity");
    descDisplay.classList.add("description");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);

    card.style.display="flex";
}

function getWeatherEmoji(weatherId){
   switch(true){
    case(weatherId >= 200 && weatherId < 300):
            return "⛈️";
    case(weatherId >= 300 && weatherId < 500):
            return "🌧️";
    case(weatherId >= 500 && weatherId < 600):
            return "🌧️";
    case(weatherId >= 600 && weatherId < 700):
            return "❄️";
    case(weatherId >= 700 && weatherId < 800):
            return "🌫️";
    case(weatherId === 800):
            return "☀️";
    case(weatherId >= 801 && weatherId < 810):
            return "☁️";
    default:
            return "❓";
    }
}

function displayError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("error");
    card.textContent = "";
    card.style.display="flex";
    card.appendChild(errorDisplay);
}


