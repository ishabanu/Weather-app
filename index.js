// check if user is logged in
// check login
let username = localStorage.getItem("username");
if (!username) {
  window.location.href = "login.html";
} else {
  document.getElementById("welcome").innerText = `Welcome, ${username}!`;
}

// OpenWeather API details
const apiKey = "e9ef63a4d764683c16b803d3f1b03d36"; // 🔑 replace with your API key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

let weatherBtn = document.getElementById("weather");
weatherBtn.addEventListener("click", () => {
  let city = document.getElementById("city").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  // Fetch weather data
  fetch(`${apiUrl}?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      if (data.cod === 200) {
        document.getElementById("result").innerHTML = `
          <h3>Weather in ${data.name}</h3>
          <p>Temperature: ${data.main.temp} °C</p>
          <p>Condition: ${data.weather[0].description}</p>
        `;
      } else {
        document.getElementById("result").innerHTML = `<p>City not found!</p>`;
      }
    })
    .catch(error => {
      console.error("Error fetching weather:", error);
      document.getElementById("result").innerHTML = `<p>Something went wrong!</p>`;
    });
});

