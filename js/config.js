/* Konfigurasi frontend — ISI SEKALI setelah Deploy backend (Apps Script → Deploy → Aplikasi web → salin URL /exec). */
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzX35ezRoyUfp9sG_kxsIw31t__TiTZEvOcyzbzyKZ3Xm9bo0jQsJBCFRWrEv8kEhHs/exec", // contoh: https://script.google.com/macros/s/AKfy.../exec
  NAMA: "Yayasan Al-Muhtarom",
  NAMA_PANJANG: "Yayasan Al-Muhtarom Pandantoyo-Temayang",
  TTL_BACA: 45000, // detik cache baca di browser (ms) — data tampil instan lalu disegarkan di latar belakang
};
