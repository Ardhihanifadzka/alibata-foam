# Alibata Foam — Landing Page & Kalkulator Pemesanan Kasur

Website *landing page* interaktif untuk **Alibata Foam**, produsen kasur busa berkualitas dan ramah lingkungan yang berlokasi di Parung, Bogor (berdiri sejak 2022). Proyek ini dikembangkan untuk menyajikan profil perusahaan, jangkauan distribusi, struktur material kasur, katalog produk, serta fitur kalkulator estimasi harga kasur ukuran standar maupun *custom* secara otomatis.

**Tautan Website:** https://ardhihanifadzka.github.io/alibata-foam/

---

## Struktur Halaman dan Penjelasan Setiap Section

Website ini disusun secara berurutan dari bagian navigasi atas hingga informasi kontak di bagian bawah:

### 1. Navbar (Navigasi Utama)
Berfungsi sebagai bilah navigasi tetap (*sticky/responsive navigation bar*) yang menampilkan identitas merek **Alibata Foam** beserta tautan lompat cepat menuju bagian utama halaman, seperti Profil, Peta Sebaran, Bedah Isi Kasur, Pilihan Produk, Testimoni, Kalkulator Harga, dan Kontak.

### 2. Hero Section (Beranda Utama)
Merupakan tampilan pembuka halaman yang memperkenalkan proposisi nilai utama Alibata Foam sebagai solusi kasur busa yang nyaman, awet, dan ramah lingkungan. Dilengkapi dengan tombol ajakan bertindak (*Call to Action*) yang mengarahkan pengunjung langsung ke katalog produk atau kalkulator simulasi harga.

### 3. Sejarah Singkat & Profil Usaha
Menjelaskan latar belakang berdirinya Alibata Foam sejak tahun 2022 di Parung, Bogor, Jawa Barat. Bagian ini memuat perjalanan usaha, komitmen terhadap pemanfaatan material busa daur ulang berkualitas tinggi, serta fokus produksi kasur tanpa per (*springless*).

### 4. Peta Sebaran Distribusi Interaktif (`sebaranApp`)
Menampilkan jangkauan pengiriman produk Alibata Foam ke berbagai wilayah di Indonesia, meliputi Jabodetabek, Jawa Barat, Jawa Tengah, Jawa Timur, Sumatra, Palembang, Bali, Kalimantan, dan wilayah lainnya. Pengunjung dapat mengklik titik wilayah pada peta untuk menampilkan panel detail area cakupan pengiriman secara langsung (*real-time*).

### 5. Keunggulan Produk
Merangkum tiga pilar keunggulan utama kasur produksi Alibata Foam:
- **Ramah Lingkungan:** Menggunakan material busa pilihan yang diproses ulang secara higienis dan berkelanjutan.
- **100% Busa Penuh Tanpa Per:** Konstruksi busa penuh yang menopang tubuh secara merata tanpa risiko pegas menonjol atau berkarat.
- **Garansi 100 Hari:** Jaminan kualitas produk selama 100 hari setelah tanggal pembelian.

### 6. Bedah Isi Kasur Interaktif (`bedahKasurApp`)
Menyajikan diagram potongan melintang kasur secara interaktif agar calon pembeli memahami susunan material di dalamnya. Pengunjung dapat memilih setiap lapisan (seperti **Busa Kulitan Atas**, **Busa Tulangan Kiri & Kanan**, **Busa Dagingan**, **Busa Rebonded Inti Tengah**, hingga **Busa Kulitan Bawah**) untuk membaca fungsi spesifik masing-masing lapisan pada panel informasi di sebelahnya.

### 7. Pilihan Kasur (Katalog Produk)
Menampilkan tiga lini produk utama beserta informasi spesifikasi singkat dan harga mulai:
- **Classic Bed (Kasur Palembang):** Mulai dari Rp 200.000 — praktis, ringan, dan cocok untuk penggunaan harian maupun ruang santai.
- **Family Bed (Kasur Keluarga):** Mulai dari Rp 350.000 — ketebalan dan kepadatan seimbang untuk kenyamanan tidur keluarga.
- **Flip Bed (Kasur Lipat):** Mulai dari Rp 500.000 — fleksibel untuk dilipat dan disimpan tanpa mengurangi daya topang busa.

### 8. Testimoni Pelanggan
Menampilkan kumpulan ulasan dan pengalaman dari pelanggan yang telah menggunakan kasur Alibata Foam. Bagian ini dilengkapi tombol navigasi geser horizontal untuk memudahkan pembacaan di perangkat desktop maupun seluler.

### 9. Kalkulator Cek Harga (`kalkulatorApp`)
Fitur simulasi perhitungan biaya pemesanan kasur secara otomatis berdasarkan pilihan pengguna:
- **Jenis Kasur:** Pemilihan tipe *Classic Bed*, *Family Bed*, atau *Flip Bed*.
- **Mode Ukuran:** Mendukung pilihan ukuran standar (*Single*, *Super Single*, *Double*, *Luxury*) maupun ukuran *Custom* (input panjang dan lebar dalam sentimeter) dengan validasi batas ukuran minimal sesuai jenis kasur.
- **Tambahan Aksesoris:** Opsi penambahan jumlah bantal dengan akumulasi total harga yang diperbarui secara otomatis.

### 10. Kontak & Footer
Berisi informasi alamat pabrik/workshop di Parung, Bogor, jam operasional, hak cipta proyek, serta tombol pemesanan langsung yang terhubung ke layanan WhatsApp admin Alibata Foam.

---

## Teknologi yang Digunakan

- **HTML5:** Penyusunan struktur semantik seluruh bagian halaman.
- **Tailwind CSS v4 (Browser CDN):** Pengaturan tata letak responsif (*mobile-first*), sistem grid, warna, serta tipografi (*Marcellus*, *Poppins*, dan *Lato*).
- **Alpine.js v3:** Pengelolaan *state* interaktif pada komponen Peta Sebaran (`sebaranApp`), Bedah Isi Kasur (`bedahKasurApp`), dan Kalkulator Cek Harga (`kalkulatorApp`).

---

## Struktur Direktori Proyek

```text
alibata-foam/
├── index.html      # Berkas utama halaman landing page
├── script.js       # Logika interaktif Alpine.js untuk peta, bedah kasur, dan kalkulator
├── img/            # Direktori aset gambar (peta sebaran, diagram kasur, foto produk)
└── README.md       # Dokumentasi proyek