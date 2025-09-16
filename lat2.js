// Arrow Function - Versi Paling Singkat (one-liner)
const luasLingkaran = r => Math.PI * r * r;

// Testing
const jariJari = 7;
console.log(`Jari-jari: ${jariJari}`);
console.log(`Luas lingkaran: ${luasLingkaran(jariJari)}`);

// Test dengan berbagai nilai
console.log(`r = 3: ${luasLingkaran(3)}`);
console.log(`r = 5: ${luasLingkaran(5)}`);
console.log(`r = 10: ${luasLingkaran(10)}`);