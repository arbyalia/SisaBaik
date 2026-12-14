# SisaBaik: Versi Sederhana (Vibe Coding)

Tugas Topik Khusus TI. Versi 2, 12 Oktober 2026.

Versi ini sengaja dibuat sesederhana mungkin:

- **Tanpa database, tanpa SQL, tanpa akun online.** Data disimpan di browser (localStorage) dan sudah berisi data contoh sejak pertama dibuka.
- **Tanpa install apa pun.** Cukup tiga file: `index.html`, `style.css`, `app.js`. Buka `index.html` di browser dan aplikasi langsung jalan.
- **Tanpa login sungguhan.** Ada tombol untuk berganti peran antara Pembeli dan Mitra, supaya demo cepat.

---

## 1. Ringkasan aplikasi

|                 |                                                                                                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nama            | SisaBaik                                                                                                                                                                                          |
| Masalah         | Banyak makanan layak konsumsi di toko roti, kafe, dan restoran terbuang setiap hari karena tidak habis terjual. Pemilik usaha rugi, padahal banyak orang mencari makanan dengan harga terjangkau. |
| Solusi          | Menjelang tutup, mitra memasang makanan berlebih dengan harga diskon. Pembeli memesan, lalu mengambil sendiri di toko dengan menunjukkan kode ambil. Bayar di tempat.                             |
| Target pengguna | Mitra: UMKM kuliner (toko roti, kafe, restoran). Pembeli: mahasiswa, pekerja, dan warga sekitar yang mencari makanan hemat.                                                                       |

Data pendukung: kajian Bappenas (2021) mencatat food loss and waste Indonesia 23–48 juta ton per tahun pada 2000–2019, dengan kerugian Rp213–551 triliun per tahun. Aplikasi serupa yang sudah ada: Surplus Indonesia (sejak 2020).

---

## 2. Fitur utama

Ada dua peran yang bisa dipilih lewat tombol di header: **Pembeli** dan **Mitra (Toko Roti Melati)**.

| No  | Fitur                  | Peran   | Isi                                                                                                                                                  |
| --- | ---------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | Ganti peran            | Semua   | Tombol di header untuk berpindah antara tampilan Pembeli dan Mitra                                                                                   |
| F2  | Lihat dan cari makanan | Pembeli | Daftar makanan yang stoknya masih ada, dikelompokkan berdasarkan batas jam ambil ("Ambil sebelum 19.00"), dengan pencarian nama makanan atau toko    |
| F3  | Pesan makanan          | Pembeli | Pilih jumlah (1 sampai sisa stok, maksimal 5), tekan Pesan, stok berkurang, lalu muncul kode ambil 6 karakter (misalnya `K7Q-4MZ`)                   |
| F4  | Pesanan saya           | Pembeli | Daftar pesanan beserta kode ambil dan status: Menunggu diambil atau Sudah diambil                                                                    |
| F5  | Kelola makanan         | Mitra   | Tambah, ubah, dan hapus makanan: nama, harga normal, harga diskon, stok, jam ambil, dan foto (pilih dari beberapa ilustrasi bawaan atau link gambar) |
| F6  | Cocokkan kode          | Mitra   | Ketik kode dari pembeli, pesanan muncul, lalu tekan "Tandai sudah diambil"                                                                           |

Aturan sederhana:

- Harga diskon harus lebih rendah dari harga normal.
- Stok tidak bisa minus. Pesanan yang melebihi stok ditolak.
- Kode ambil memakai huruf dan angka yang tidak mudah tertukar (tanpa 0, O, 1, I, L).
- Ada tombol "Reset data contoh" untuk mengembalikan data seperti semula sebelum demo.

Sengaja tidak dibuat: login sungguhan, database, pembayaran online, peta, notifikasi, deploy.

---

## 3. Data contoh

Saat pertama dibuka (atau setelah reset), aplikasi berisi:

- 3 toko: Toko Roti Melati, Kafe Senja, Warung Bu Sari.
- 6–8 makanan dengan harga, stok, dan jam ambil berbeda-beda (sebagian berakhir jam 19.00, sebagian jam 21.00).
- 2 pesanan contoh: satu menunggu diambil, satu sudah diambil.

Semua data tersimpan di localStorage, jadi tetap ada walaupun halaman di-refresh.

---

## 4. Arah desain

Disusun dengan skill frontend-design.

**Konsep:** rak toko roti jam delapan malam. Suasananya tenang dan rapi, dan satu-satunya yang mencolok adalah stiker harga diskon kuning yang ditempel miring.

**Warna**

| Nama         | Hex       | Untuk                                                |
| ------------ | --------- | ---------------------------------------------------- |
| Rak          | `#EEF0EC` | Latar halaman                                        |
| Kertas       | `#FFFFFF` | Permukaan baris, form, kartu kode                    |
| Tinta        | `#23264F` | Teks utama dan tombol utama                          |
| Tinta lembut | `#5B6070` | Teks sekunder                                        |
| Stiker       | `#FFD23F` | Hanya untuk stiker harga diskon                      |
| Coret        | `#C8423A` | Harga normal yang dicoret, tombol hapus, pesan error |
| Garis        | `#D9DCD6` | Garis pemisah dan tepi input                         |

**Huruf:** satu keluarga saja, Archivo dari Google Fonts. Harga dan kode ambil memakai versi sempit dan tebal (`font-stretch: 75%`, tebal 800, angka `tabular-nums`) seperti label harga di toko. Teks biasa memakai lebar normal, 16 px.

**Layout**

- Satu kolom, lebar maksimum 640 px, rata kiri, nyaman di HP maupun laptop.
- Makanan ditampilkan sebagai baris, bukan kartu: foto kecil di kiri dengan stiker harga kuning miring (−3°) di pojoknya, lalu nama, toko, harga normal dicoret, dan sisa stok.
- Judul kelompok waktu ("Ambil sebelum 19.00") menjadi penanda utama.
- Tanpa bayangan, tanpa gradasi, tanpa label huruf kapital semua.
- Satu animasi saja: kode ambil muncul dengan efek skala singkat saat pesanan berhasil.

**Tulisan di layar:** bahasa Indonesia santai dengan "kamu". Contoh: tombol "Pesan" lalu pesan "Pesanan dibuat", tombol "Tandai sudah diambil" lalu pesan "Sudah diambil". Kalau kosong: "Belum ada makanan yang bisa diambil sekarang." Kalau stok kurang: "Stok tinggal 2. Kurangi jumlah pesanan."

---

## 5. Cara mengerjakan dengan Claude Code

### Persiapan

1. Buka Terminal (⌘Space, ketik Terminal), lalu masuk ke folder proyek:
   ```bash
   cd ~/Documents/project_tkti
   claude
   ```
2. Pastikan file ini ada di folder itu dengan nama `SISABAIK.md`.
3. Cek skill: ketik `/skills` dan pastikan `frontend-design` ada.

### Prompt 1: buat aplikasinya

Tekan Shift+Tab sampai muncul `⏸ plan mode on`, lalu tempel:

```text
/frontend-design
Buat aplikasi SisaBaik sesuai @SISABAIK.md. Baca seluruh dokumennya dulu.

Ketentuan teknis:
- Hanya HTML, CSS, dan JavaScript biasa dalam tiga file: index.html, style.css, app.js. Tanpa framework, tanpa npm, tanpa build. Aplikasi harus jalan hanya dengan membuka index.html di browser.
- Font Archivo dimuat dari Google Fonts.
- Data disimpan di localStorage dan diisi data contoh (bagian 3) saat pertama dibuka. Sediakan tombol "Reset data contoh".
- Semua fitur F1–F6 di bagian 2, dengan arah desain di bagian 4.
- Harga diformat rupiah (Rp18.000) dan jam memakai format 19.00.
- Foto makanan memakai ilustrasi SVG sederhana buatan sendiri di dalam kode, supaya tidak bergantung pada internet.
```

Baca rencananya, lalu setujui. Setelah selesai, buka aplikasinya:

```bash
open index.html
```

### Prompt 2: perbaiki tampilan

Ambil screenshot aplikasi (⌘⌃⇧4, tarik area), tempel ke Claude Code dengan Ctrl+V, lalu kirim:

```text
Ini tampilan aplikasinya sekarang. Bandingkan dengan bagian 4 di @SISABAIK.md, sebutkan yang tidak sesuai, lalu perbaiki.
```

Ulangi kalau masih ada yang kurang.

### Prompt 3: perbaiki bug (kalau ada)

Jelaskan gejalanya dengan spesifik, misalnya:

```text
Saat saya memesan 3 porsi roti sobek yang stoknya 2, pesanan tetap berhasil. Seharusnya ditolak dengan pesan stok. Perbaiki.
```

### Checkpoint

- [ ] `index.html` terbuka di browser dan langsung menampilkan data contoh.
- [ ] Sebagai Pembeli: pencarian bekerja, memesan mengurangi stok, kode ambil muncul.
- [ ] Memesan melebihi stok ditolak.
- [ ] Sebagai Mitra: tambah, ubah, dan hapus makanan bekerja. Harga diskon yang lebih tinggi dari harga normal ditolak.
- [ ] Mitra memasukkan kode pesanan, lalu menandainya sudah diambil, dan di tampilan Pembeli statusnya ikut berubah.
- [ ] Setelah refresh, data tetap ada. "Reset data contoh" mengembalikan data awal.
- [ ] Tampilan rapi di mode HP (Chrome: ⌘⌥I, lalu ⌘⇧M).

### Tips

- Esc menghentikan Claude kalau arahnya salah. Esc dua kali membuka menu untuk kembali ke titik sebelumnya.
- Kalau sudah dua kali dikoreksi tetap salah, ketik `/clear`, lalu tulis ulang permintaan dengan lebih jelas.
- Sebelum presentasi, tekan "Reset data contoh" supaya datanya rapi.

---

## 6. Bahan laporan tugas

| Poin di slide              | Isi                                                                         |
| -------------------------- | --------------------------------------------------------------------------- |
| 1. Nama aplikasi           | SisaBaik                                                                    |
| 2. Permasalahan            | Makanan layak konsumsi terbuang karena tidak habis terjual (bagian 1)       |
| 3. Target pengguna         | Mitra UMKM kuliner dan pembeli yang mencari makanan hemat                   |
| 4. Fitur utama             | F1–F6 (bagian 2)                                                            |
| 5. Prompt yang digunakan   | Prompt perancangan di claude.ai (di bawah) dan Prompt 1–3 di bagian 5       |
| 6. Hasil yang diberikan AI | Ide-ide aplikasi, penilaian ide SisaBaik, dokumen ini, dan kode aplikasinya |
| 7. Evaluasi                | Di bawah                                                                    |

Prompt perancangan yang dipakai di claude.ai:

1. Minta brainstorming ide aplikasi selain aplikasi pencatatan.
2. Koreksi: AI hanya alat bantu pengembangan, aplikasinya tidak harus memakai AI, dan jangan mempersempit lingkup.
3. "saya tertarik dengan SisaBaik, bagaimana menurutmu?"
4. Minta versi aplikasi sederhana.
5. Minta dokumen .md dan panduan Claude Code dengan skill frontend-design.
6. Minta versi yang benar-benar sederhana tanpa database, cukup kode saja, untuk vibe coding.

Catatan evaluasi:

1. Iterasi pertama kurang tepat. AI mengira aplikasinya harus punya fitur AI dan terlalu menyesuaikan dengan latar belakang pengguna. Setelah dikoreksi, ide berikutnya lebih sesuai.
2. Penilaian ide SisaBaik akurat karena disertai sumber (Bappenas, Surplus Indonesia), tapi AI menambah fitur pembeda yang melebihi kebutuhan.
3. Dokumen versi pertama terlalu kompleks untuk tugas ini: memakai database online, SQL, login sungguhan, dan deploy. Setelah diminta, AI menyederhanakannya menjadi aplikasi HTML, CSS, dan JavaScript dengan data di browser.
4. Pelajaran: batasan seperti "aplikasi sederhana", "AI hanya alat bantu", "vibe coding", dan "cukup jalan di lokal" sebaiknya disebutkan sejak prompt pertama.
5. Hasil Claude Code (isi setelah coding): berapa kali perlu koreksi, bug apa yang muncul, dan apakah semua checkpoint lulus.

Sumber:

- [Limbah Makanan di Indonesia Sebabkan Kerugian Ekonomi Rp551 Triliun per Tahun – Bisnis.com (2021)](https://ekonomi.bisnis.com/read/20210610/9/1403752/limbah-makanan-di-indonesia-sebabkan-kerugian-ekonomi-rp551-triliun-per-tahun)
- [Agung Saputra raih penghargaan APEC Bio-Circular-Green 2024 – Antara Jabar](https://jabar.antaranews.com/berita/565525/agung-saputra-tolak-tawaran-kerja-di-inggris-hingga-raih-penghargaan-apec-bio-circular-green-2024)
