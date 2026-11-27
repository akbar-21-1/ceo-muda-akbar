
 // SOAL ARRAY: ANGKA ACAK

// 1. Membuat array berisi 10 angka acak
const angka = [];

for (let i = 0; i < 10; i++) {
    angka.push(Math.floor(Math.random() * 100) + 1);
}

console.log("=== PROGRAM ARRAY ANGKA ACAK ===");

// 2. Menampilkan angka di dalam array
console.log("Angka di dalam array:", angka);

// 3. Mengurutkan angka dari terbesar ke terkecil
const terbesar = [...angka].sort((a, b) => b - a);
console.log("Urutan terbesar ke terkecil:", terbesar);

// 4. Mengurutkan angka dari terkecil ke terbesar
const terkecil = [...angka].sort((a, b) => a - b);
console.log("Urutan terkecil ke terbesar:", terkecil);

// 5. Menghitung jumlah seluruh angka di dalam array
const jumlah = angka.reduce((total, nilai) => total + nilai, 0);
console.log("Jumlah seluruh angka:", jumlah);

// 6. Menampilkan angka ganjil di dalam array
const ganjil = angka.filter(nilai => nilai % 2 !== 0);
console.log("Angka ganjil:", ganjil);
