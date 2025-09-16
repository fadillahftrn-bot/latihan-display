  // Navigation functions
        function showSection(sectionId, clickedLink) {
            // Hide all sections
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected section
            document.getElementById(sectionId).classList.add('active');
            
            // Update active nav link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            clickedLink.classList.add('active');
            
            // Update page title and subtitle based on section
            const pageTitle = document.getElementById('pageTitle');
            const pageSubtitle = document.getElementById('pageSubtitle');
            
            switch(sectionId) {
                case 'home':
                    pageTitle.textContent = '🌡️ Dashboard Penghitung Suhu';
                    pageSubtitle.textContent = 'Monitoring dan Konversi Suhu Real-time';
                    break;
                case 'about':
                    pageTitle.textContent = '📖 Tentang TempDash';
                    pageSubtitle.textContent = 'Platform monitoring suhu terdepan untuk berbagai kebutuhan';
                    break;
                case 'services':
                    pageTitle.textContent = '🛠️ Layanan Kami';
                    pageSubtitle.textContent = 'Solusi komprehensif untuk monitoring dan analisis suhu';
                    break;
                case 'contact':
                    pageTitle.textContent = '📞 Hubungi Kami';
                    pageSubtitle.textContent = 'Kami siap membantu kebutuhan monitoring suhu Anda';
                    break;
            }
            
            // Close mobile menu if open
            document.getElementById('navMenu').classList.remove('active');
            document.getElementById('navToggle').classList.remove('active');
        }

        function toggleNav() {
            const navMenu = document.getElementById('navMenu');
            const navToggle = document.getElementById('navToggle');
            
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        }

        function submitForm(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simulate form submission
            alert(`Terima kasih ${name}! Pesan Anda telah terkirim.\n\nKami akan segera merespons melalui email: ${email}`);
            
            // Reset form
            document.querySelector('#contact form').reset();
        }

        // Inisialisasi data
        function initializeData() {
            // Generate data suhu harian
            for (let i = 0; i < 24; i++) {
                dailyTemps.push(Math.floor(Math.random() * 20) + 15); // 15-35°C
            }
            updateChart();
            
            // Generate riwayat suhu
            for (let i = 0; i < 5; i++) {
                const temp = Math.floor(Math.random() * 20) + 15;
                const time = new Date(Date.now() - i * 3600000).toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
                temperatureHistory.unshift({ temp, time });
            }
            updateHistory();
            updateStatistics();
        }

        // Konversi suhu
        function convertTemperature() {
            const inputTemp = parseFloat(document.getElementById('inputTemp').value);
            const fromUnit = document.getElementById('fromUnit').value;
            const toUnit = document.getElementById('toUnit').value;
            
            if (isNaN(inputTemp)) {
                alert('Masukkan suhu yang valid!');
                return;
            }

            let celsius = inputTemp;
            
            // Konversi ke Celsius dulu
            if (fromUnit === 'fahrenheit') {
                celsius = (inputTemp - 32) * 5/9;
            } else if (fromUnit === 'kelvin') {
                celsius = inputTemp - 273.15;
            }
            
            // Konversi dari Celsius ke unit target
            let result = celsius;
            let unit = '°C';
            
            if (toUnit === 'fahrenheit') {
                result = celsius * 9/5 + 32;
                unit = '°F';
            } else if (toUnit === 'kelvin') {
                result = celsius + 273.15;
                unit = 'K';
            }
            
            document.getElementById('conversionResult').innerHTML = 
                `${result.toFixed(2)}${unit}`;
        }

        // Generate suhu acak
        function generateRandomTemp() {
            const newTemp = Math.floor(Math.random() * 30) + 10; // 10-40°C
            document.getElementById('currentTemp').textContent = newTemp;
            
            // Update status
            const statusEl = document.getElementById('tempStatus');
            if (newTemp < 18) {
                statusEl.textContent = 'Dingin';
                statusEl.className = 'temp-status cold';
            } else if (newTemp < 28) {
                statusEl.textContent = 'Normal';
                statusEl.className = 'temp-status mild';
            } else {
                statusEl.textContent = 'Panas';
                statusEl.className = 'temp-status hot';
            }
            
            // Update perbandingan
            updateComparison(newTemp);
            
            // Tambah ke riwayat
            const currentTime = new Date().toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit'
            });
            temperatureHistory.unshift({ temp: newTemp, time: currentTime });
            if (temperatureHistory.length > 10) {
                temperatureHistory.pop();
            }
            updateHistory();
            
            // Update statistik
            dailyTemps.push(newTemp);
            if (dailyTemps.length > 24) {
                dailyTemps.shift();
            }
            updateChart();
            updateStatistics();
        }

        // Update perbandingan suhu
        function updateComparison(celsius) {
            const fahrenheit = celsius * 9/5 + 32;
            const kelvin = celsius + 273.15;
            
            document.getElementById('celsiusComp').textContent = `${celsius}°C`;
            document.getElementById('fahrenheitComp').textContent = `${fahrenheit.toFixed(0)}°F`;
            document.getElementById('kelvinComp').textContent = `${kelvin.toFixed(0)}K`;
        }

        // Update grafik
        function updateChart() {
            const chartBars = document.getElementById('chartBars');
            chartBars.innerHTML = '';
            
            const maxTemp = Math.max(...dailyTemps);
            
            dailyTemps.forEach(temp => {
                const bar = document.createElement('div');
                bar.className = 'bar';
                const height = (temp / maxTemp) * 160;
                bar.style.height = `${height}px`;
                bar.title = `${temp}°C`;
                chartBars.appendChild(bar);
            });
        }

        // Update riwayat
        function updateHistory() {
            const historyList = document.getElementById('historyList');
            historyList.innerHTML = '';
            
            temperatureHistory.forEach(record => {
                const item = document.createElement('div');
                item.className = 'history-item';
                item.innerHTML = `
                    <span class="history-temp">${record.temp}°C</span>
                    <span class="history-time">${record.time}</span>
                `;
                historyList.appendChild(item);
            });
        }

        // Update statistik
        function updateStatistics() {
            if (dailyTemps.length === 0) return;
            
            const maxTemp = Math.max(...dailyTemps);
            const minTemp = Math.min(...dailyTemps);
            const avgTemp = Math.round(dailyTemps.reduce((a, b) => a + b, 0) / dailyTemps.length);
            
            document.getElementById('maxTemp').textContent = `${maxTemp}°C`;
            document.getElementById('minTemp').textContent = `${minTemp}°C`;
            document.getElementById('avgTemp').textContent = `${avgTemp}°C`;
        }

        // Auto-update suhu setiap 30 detik
        function startAutoUpdate() {
            setInterval(() => {
                if (Math.random() > 0.7) { // 30% kemungkinan update otomatis
                    generateRandomTemp();
                }
            }, 30000);
        }

        // Inisialisasi saat halaman dimuat
        document.addEventListener('DOMContentLoaded', function() {
            initializeData();
            convertTemperature(); // Konversi awal
            updateComparison(24); // Perbandingan awal
            startAutoUpdate();
        });

        // Event listener untuk input suhu
        document.getElementById('inputTemp').addEventListener('input', convertTemperature);
        document.getElementById('fromUnit').addEventListener('change', convertTemperature);
        document.getElementById('toUnit').addEventListener('change', convertTemperature);