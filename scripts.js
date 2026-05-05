const apiKey = "23f275db123fa1c3d5392bdaf8f77d94";

async function getWeather() {
  const city = document.getElementById("city").value;
  const error = document.getElementById("error");

  if (city === "") {
    error.innerText = "Please enter city name!";
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      error.innerText = "City not found!";
      return;
    }

    error.innerText = "";

    // Date
    const today = new Date();
    document.getElementById("date").innerText = today.toDateString();

    // Data show
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = "🌡 Temp: " + data.main.temp + "°C";
    document.getElementById("desc").innerText = "☁ " + data.weather[0].description;

    // Icon
    const iconCode = data.weather[0].icon;
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  } catch (err) {
    error.innerText = "Something went wrong!";
  }
}