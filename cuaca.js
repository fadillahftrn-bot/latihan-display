// Contoh data cuaca statis
const weatherData = {
  Jakarta: {
    temperature: 28,
    condition: "Cerah",
    humidity: 70,
    windSpeed: 10
  },
  Bandung: {
    temperature: 22,
    condition: "Berawan",
    humidity: 80,
    windSpeed: 8
  },
  Surabaya: {
    temperature: 30,
    condition: "Hujan Ringan",
    humidity: 85,
    windSpeed: 12
  }
};

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

const cityNameEl = document.getElementById('cityName');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');

function updateWeather(city) {
  const data = weatherData[city];
  if (!data) {
    alert('Data cuaca untuk kota tersebut tidak tersedia.');
    return;
  }

  cityNameEl.textContent = city;
  temperatureEl.textContent = `${data.temperature}°C`;
  conditionEl.textContent = data.condition;
  humidityEl.textContent = `${data.humidity}%`;
  windSpeedEl.textContent = `${data.windSpeed} km/jam`;
}

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city === '') {
    alert('Masukkan nama kota terlebih dahulu.');
    return;
  }
  updateWeather(city);
});

// Tampilkan data default saat halaman dimuat
updateWeather('Jakarta');