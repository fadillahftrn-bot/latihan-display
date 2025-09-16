function showContent(menu) {
      const content = document.getElementById("content");

      if (menu === "home") {
        content.innerHTML = "<h3>🏠 Home</h3><p>Ini halaman utama dashboard.</p>";
      } else if (menu === "about") {
        content.innerHTML = "<h3>👤 About</h3><p>Ini halaman tentang aplikasi.</p>";
      } else if (menu === "services") {
        content.innerHTML = "<h3>⚙️ Services</h3><p>Ini halaman layanan.</p>";
      } else if (menu === "contact") {
        content.innerHTML = "<h3>🚪 Contact</h3><p>Ini halaman kontak.</p>";
      } else if (menu === "weather") {
        content.innerHTML = "<h3>🌤️ Cuaca Hari Ini</h3><div id='weather' class='weather'>Sedang memuat...</div>";
        getWeather();
      }
    }

    async function getWeather() {
      const apiKey = "YOUR_API_KEY"; // 🔑 Ganti dengan API key dari OpenWeatherMap
      const city = "Jakarta";        // Ganti sesuai kota
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
          document.getElementById("weather").innerText = "Gagal mengambil data cuaca!";
          return;
        }

        const weatherInfo = `
          Kota: ${data.name}<br>
          Suhu: ${data.main.temp} °C<br>
          Kondisi: ${data.weather[0].description}<br>
          Kelembaban: ${data.main.humidity}%<br>
          Angin: ${data.wind.speed} m/s
        `;
        document.getElementById("weather").innerHTML = weatherInfo;
      } catch (error) {
        document.getElementById("weather").innerText = "Terjadi kesalahan!";
      }
    }