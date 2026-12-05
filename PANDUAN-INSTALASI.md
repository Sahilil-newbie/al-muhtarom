# Panduan Instalasi — AL-MUHTAROM APP

Aplikasi terdiri dari **dua bagian**:

| Bagian | Isi | Dipasang di |
|---|---|---|
| **Backend** | 15 berkas `.gs` + `appsscript.json` | Google Apps Script (disalin-tempel) |
| **Frontend** | `index.html`, `masuk.html`, `app.html`, folder `css/`, `js/` | GitHub Pages (satu ZIP) |

Ikuti urutan 1 → 7. Tidak perlu bisa coding.

---

## 1. Pasang Backend di Google Apps Script

1. Buka <https://script.google.com> dengan **akun Google pemilik aplikasi** (akun ini yang menyimpan Spreadsheet & Drive). Klik **Proyek baru**, beri nama `AL-MUHTAROM API`.
2. Klik ikon roda gigi **Setelan proyek** → centang **"Tampilkan berkas manifes appsscript.json di editor"**.
3. Buka berkas `appsscript.json` di editor, **hapus isinya**, tempel isi berkas `appsscript.json` dari kami.
4. Buat berkas skrip satu per satu (tanda **+** → **Skrip**), **nama sama persis** dengan daftar ini, lalu tempel isinya. Berkas bawaan `Code.gs` dihapus.

   `Core` · `Kode` · `Auth` · `Akademik` · `DocEngine` · `Absensi` · `Notif` · `Jadwal` · `Elearning` · `Nilai` · `Migrasi` · `Laporan` · `Dummy` · `Setup` · `AI`

   Simpan semuanya (Ctrl+S).
5. Di bagian atas editor pilih fungsi **`setupAppEnvironment`** → klik **Jalankan**.
   - Pertama kali akan muncul jendela izin → **Tinjau izin** → pilih akun → **Lanjutan** → **Buka … (tidak aman)** → **Izinkan**. (Wajar: skrip milik Anda sendiri.)
6. Buka **Log eksekusi**. Catat dua hal **sekarang** (tampil sekali):
   - `🔐 AKSES DARURAT` → nama pengguna **darurat** dan kata sandinya.
   - Tautan Spreadsheet database.
7. Klik **Terapkan → Deployment baru → jenis "Aplikasi web"**:
   - *Jalankan sebagai*: **Saya**
   - *Yang memiliki akses*: **Siapa saja**
   - Klik **Terapkan**, lalu **salin URL yang berakhiran `/exec`**.

> Setiap kali Anda mengubah kode `.gs`, buat **Deployment baru** (atau *Kelola deployment → Edit → Versi baru*) agar perubahan aktif.

## 2. Pasang Frontend di GitHub Pages

1. Ekstrak `almuhtarom-frontend.zip`. **Folder hasil ekstrak itulah folder proyek**; di dalamnya langsung terlihat `index.html`, `app.html`, `masuk.html`, folder `css` dan `js`. Jangan masuk lebih dalam.
2. Buka `js/config.js` dengan Notepad dan ganti
   `API_URL: "GANTI_DENGAN_URL_EXEC_APPS_SCRIPT"` dengan URL `/exec` dari langkah 1.7. Simpan.
3. Di <https://github.com> buat repository baru (misal `almuhtarom`), **Public**, tanpa README.
4. Buka terminal **di dalam folder hasil ekstrak** dan jalankan:
   ```bash
   git init
   git add .
   git commit -m "Versi pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/almuhtarom.git
   git push -u origin main
   ```
   (Saat diminta kata sandi, gunakan *Personal Access Token*: GitHub → Settings → Developer settings → Tokens (classic) → centang `repo`.)
5. Repository → **Settings → Pages** → *Branch*: `main`, folder `/ (root)` → **Save**. Tunggu 1–2 menit; alamat situs: `https://USERNAME.github.io/almuhtarom/`.
6. Update berikutnya: ubah berkas → `git add .` → `git commit -m "Pembaruan"` → `git push`.

## 3. Aktifkan Login Google Pegawai

1. <https://console.cloud.google.com> → buat proyek → **APIs & Services → OAuth consent screen** (External, isi nama aplikasi & email).
2. **Credentials → Create credentials → OAuth client ID → Web application**.
   - *Authorized JavaScript origins*: `https://USERNAME.github.io` (tanpa garis miring di akhir).
3. Salin **Client ID** (berakhiran `.apps.googleusercontent.com`).
4. Buka `masuk.html` di situs Anda → **Akses darurat** → masuk dengan kredensial dari langkah 1.6.
5. Menu **Pengaturan → Kunci Layanan** → tempel **Google Client ID** → Simpan.
6. Menu **Pengaturan → Pengaturan Jenjang** → isi **URL situs** (`https://USERNAME.github.io/almuhtarom`) — dipakai untuk QR verifikasi dokumen. Simpan.
7. **Pengaturan → Kunci Layanan → Akses Darurat**: ganti kata sandi darurat dengan yang baru.
8. Akun Google yang menjalankan setup otomatis menjadi **Super Admin**. Tambah pegawai lain di **Pengaturan → Pengguna** atau **Data Murid → Kelas, Guru & Mapel**.

## 4. Coba Dulu dengan Data Uji Coba (150 murid, 25 guru)

1. Menu **Pengaturan → Data Uji Coba → Buat Data Uji Coba** (6 tahap otomatis, ±1–3 menit).
2. Tombol **"Coba masuk sebagai…"** membuka tampilan Admin TU, Wali Kelas, Guru, Murid, dan Wali **tanpa akun Google asli**.
3. Murid uji masuk dengan NIS `UJI-0001`, sandi `Uji12345`. Semua nomor WA dummy berawalan `0800000` dan **tidak pernah dikirimi pesan**.
4. Uji: absensi QR (menu Absensi → cetak kartu di menu Kartu Siswa), jadwal, kuis (kelas 5A/5B), nilai & rapor, PPDB, surat.
5. **Sebelum data asli masuk**: **Data Uji Coba → Hapus Data Uji** (ketik `HAPUS DATA UJI`). Data asli tidak tersentuh.

## 5. Masukkan Data Asli

Urutan yang disarankan di menu **Data Murid → Impor Data**: **Kelas → Mapel → Guru → Murid**.
Unggah CSV/Excel atau tempel tautan Google Sheets lama → periksa pemetaan kolom → **Uji Pindai (dry-run)** → **Jalankan Impor**. Aman diulang.

## 6. WhatsApp (Fonnte) — bisa di-ON/OFF-kan

1. Daftar di Fonnte, sambungkan nomor WA sekolah, salin **token**.
2. **Pengaturan → Kunci Layanan → Token WhatsApp** → Simpan.
3. **Notifikasi** → hidupkan saklar **WhatsApp**. Mati kapan saja dengan saklar yang sama; pesan baru tertampung di antrean.
4. **Batas harian bawaan 100 pesan** (ubah di tab *Batas & Uji*). Pesan dikirim bertahap (10 per menit, jeda acak 3–8 detik, jam 05.00–21.00 WIB) untuk menekan risiko blokir.
5. Prioritas antrean: OTP & akun baru → PPDB → rapor → pengingat guru → nilai → **absensi** → blast. Bila absensi masuk dihidupkan untuk semua murid (150/hari) sebagian akan menunggu atau kedaluwarsa (24 jam). Matikan per kejadian di tab **Matriks Kejadian** bila perlu.

## 7. AI Gemini untuk Jadwal

1. Buat kunci di <https://aistudio.google.com/apikey>.
2. **Pengaturan → Kunci Layanan → AI Gemini** → tambah/aktifkan penyedia → tempel kunci → **Uji koneksi** → pilih model dari daftar.
3. Menu **Jadwal → Susun dengan AI**. Hasil AI **divalidasi ulang server**; jadwal bentrok ditolak.

---

## Cara kerja singkat

- **Cepat**: halaman memakai cache browser (tampil dulu, segarkan kemudian), cache server berversi, tulis Sheets per-blok, absensi QR memberi respons instan dan menyinkronkan di latar belakang (aman saat sinyal lemah).
- **Aman**: semua rahasia hanya di *Script Properties*; kata sandi di-hash + garam di sheet `Kredensial` (tidak di-cache); hak akses ditegakkan di server per peran × modul × aksi; kunci jawaban ujian tidak pernah dikirim ke browser.
- **Cadangan**: otomatis tiap Minggu (4 salinan terakhir) di folder Drive `AL-MUHTAROM APP/Cadangan`.
- **Pemicu waktu** (dibuat otomatis): `pemrosesGabungan` tiap menit, `bersihkanHarian`, `cadanganMingguan`.

## Hal yang perlu Anda ketahui (jujur)

1. Kode **belum dijalankan di lingkungan Google asli** oleh pembuatnya (tidak ada akses ke akun Anda). Pengujian logika murni (normalisasi WA/tanggal, pemetaan kolom, parser soal, modifier template, bobot nilai) lulus; selebihnya diuji pada **langkah 4 (data uji coba)**. Bila ada galat, salin pesan galat/Log eksekusi untuk diperbaiki.
2. **QR pada surat resmi** dibuat lewat layanan `quickchart.io` (butuh internet dari server). Bila gagal, surat tetap terbit dengan kode verifikasi teks.
3. **Kartu siswa, rapor, dan laporan PDF** dicetak dari browser (*Cetak → Simpan sebagai PDF*) — nol kuota Apps Script. Surat resmi (Doc Engine) menghasilkan PDF/Word dari template Google Docs di Drive.
4. Penyusunan jadwal AI berjalan **sinkron** (10–40 detik, jendela tetap terbuka), bukan latar belakang.
5. Akun murid/wali dibuat dengan sandi acak yang dikirim lewat WhatsApp. Bila WA belum aktif, gunakan **Reset sandi** (sandi sementara tampil sekali di layar).
6. Jenjang PAUD/RA secara bawaan **tanpa akun login murid** dan **tanpa e-learning** (sesuai PRD); ubah di Pengaturan Jenjang.
7. Absensi QR perlu HTTPS (GitHub Pages sudah HTTPS) dan izin kamera; alternatif: alat pemindai USB (mengetik kode lalu Enter).
8. Batas Google: surel ≈ 100/hari (akun gratis), eksekusi Apps Script 6 menit/eksekusi. Impor & pembuatan data uji sudah dipecah per potongan.
9. Verifikasi dokumen publik: `verifikasi.html?kode=XXXXXXXXXXXXXXXXXXXX`.
