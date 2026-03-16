const API_KEY = "8f0831eeb76eaf895cbf7f25de800eb1";
const input = document.querySelector(".search");
const search = document.getElementById("search");

search.addEventListener("click", () => {
  const City = input.value;
  axios
    .get(
      `https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${API_KEY}&units=metric`,
    )
    .then(function (response) {
      let name_city = response.data.name;
      let temp = Math.round(response.data.main.temp);
      let humidity = response.data.main.humidity;
      let wind = response.data.wind.speed;
      document.querySelector(".Grade_Weather").textContent = `${temp}°`;
      document.querySelector(".country").textContent = name_city;
      document.querySelector(".Grad_humidity").textContent = `${humidity}%`;
      document.querySelector(".Grad_wind").textContent = `${wind}km/h`;
    })
    .catch(function (error) {
      alert("Error in the name");
    });
});
