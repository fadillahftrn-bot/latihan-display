const prompt = require("prompt-sync")();

const luaspersegipanjang =  (panjang,lebar) => panjang * lebar;
let panjang = parseFloat(prompt("Masukan Panjang : "));
let lebar =parseFloat(prompt("Masukan Lebar : "));

console.log(`luas persegi panjang adalah : ${luaspersegipanjang(panjang,lebar)}`);

//lingkaran
const luasLingkaran =  (jariJari) => jariJari*Math.PI;
let jariJari = parseFloat(prompt("Masukan Panjang : "));

console.log(`luas lingkaran adalah : ${luaslingkaran(jariJari)}`);
