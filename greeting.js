const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour >= 5 && hour <= 11) greeting.innerText = "Selamat Pagi 🌸";
else if (hour <= 14) greeting.innerText = "Selamat Siang ☀️";
else if (hour <= 17) greeting.innerText = "Selamat Sore 🌷";
else greeting.innerText = "Selamat Malam 🌙";
