// Kalkulator sederhana dengan prompt + console.log (versi diperbaiki)
const prompt = require("prompt-sync")();

let angka1 = parseFloat(prompt("Masukkan angka pertama:"));
let operator = prompt("Pilih operator (+, -, *, /):");
let angka2 = parseFloat(prompt("Masukkan angka kedua:"));
let hasil;

// Validasi input angka
if (isNaN(angka1) || isNaN(angka2)) {
  hasil = "Input harus berupa angka!";
} else {
  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;
    case "-":
      hasil = angka1 - angka2;
      break;
    case "*":
      hasil = angka1 * angka2;
      break;
    case "/":
      hasil = angka2 === 0 ? "Error: tidak bisa dibagi 0" : angka1 / angka2;
      break;
    default:
      hasil = "Operator tidak valid!";
  }
}

console.log("Hasil: " + hasil);
console.log("Perhitungan:", angka1, operator, angka2, "=", hasil);
