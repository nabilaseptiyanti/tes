var usia = 30;
let skor = 52 + 33;
const lokasi = "Trenggelek";
console.log("Usia kamu adalah " + usia);
console.log("Lokasi kamu di " + lokasi);
console.log("Skor kamu adalah " + skor);

// Tanya input ke pengguna
let nama = prompt("Halo, nama kamu siapa?");

// Cari elemen h2 di dalam .hero
let judulHero = document.querySelector(".hero h2");

// Ubah teksnya sesuai input pengguna
judulHero.innerText = `Salam kenal, ${nama}!`;