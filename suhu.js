document.getElementById('convertBtn').addEventListener('click', function() {
  const celciusInput = document.getElementById('celcius').value;
  const celcius = parseFloat(celciusInput);

  const resultDiv = document.getElementById('result');

  if (isNaN(celcius)) {
    resultDiv.textContent = "Mohon masukkan angka suhu yang valid.";
    return;
  }

  // Konversi suhu
  const fahrenheit = (celcius * 9/5) + 32;
  const kelvin = celcius + 273.15;

  // Tampilkan hasil dengan 2 angka desimal
  resultDiv.innerHTML = `
    <p>${celcius.toFixed(2)} °C = ${fahrenheit.toFixed(2)} °F</p>
    <p>${celcius.toFixed(2)} °C = ${kelvin.toFixed(2)} K</p>
  `;
});