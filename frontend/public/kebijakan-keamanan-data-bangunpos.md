# Kebijakan Keamanan Data BangunPOS

**Terakhir diperbarui: 8 Agustus 2025**

BangunPOS memahami bahwa data merupakan bagian penting dari operasional dan keberlangsungan bisnis toko bangunan. Informasi penjualan, pembelian, persediaan, pelanggan, pemasok, karyawan, dan keuangan perlu dikelola dengan perlindungan yang memadai.

Karena itu, **PT OEL TEKNOLOGI INFORMATIKA** ("**BangunPOS**", "**kami**") berkomitmen menjaga kerahasiaan, integritas, dan ketersediaan data yang diproses melalui layanan BangunPOS.

Kebijakan Keamanan Data ini menjelaskan prinsip, langkah perlindungan, tanggung jawab, dan penanganan insiden keamanan dalam penggunaan BangunPOS.

## 1. Tujuan Keamanan Data

Kebijakan ini bertujuan untuk:

- Melindungi data toko dan informasi pengguna dari akses yang tidak sah.
- Menjaga agar data tidak diubah, dirusak, atau dihapus tanpa kewenangan.
- Mendukung ketersediaan data agar operasional toko dapat berjalan dengan baik.
- Mengurangi risiko kehilangan data akibat kesalahan pengguna, gangguan teknis, atau insiden keamanan.
- Menjelaskan tanggung jawab BangunPOS dan pengguna dalam menjaga keamanan informasi.

## 2. Cakupan Perlindungan

Perlindungan keamanan data BangunPOS mencakup informasi yang diproses melalui layanan, antara lain:

- Data akun pemilik toko dan pengguna.
- Informasi toko, cabang, dan karyawan.
- Data barang, kategori, harga, dan persediaan.
- Data penjualan, pembelian, retur, dan transaksi.
- Data pelanggan dan pemasok.
- Data kas, pengeluaran, pemasukan, utang, piutang, dan laporan keuangan.
- Dokumen, faktur, nota, dan lampiran transaksi.
- Catatan aktivitas pengguna dan informasi teknis yang berkaitan dengan keamanan sistem.

Cakupan perlindungan dapat berbeda sesuai fitur yang digunakan, konfigurasi akun, dan layanan pihak ketiga yang terintegrasi.

## 3. Pemisahan Data Antar-Toko

BangunPOS dirancang sebagai layanan SaaS yang dapat digunakan oleh beberapa toko atau badan usaha. Oleh karena itu, pemisahan data antar akun atau tenant merupakan prinsip keamanan yang penting.

Kami menerapkan atau mengembangkan kontrol teknis untuk memastikan bahwa akses terhadap data dibatasi berdasarkan identitas akun, toko, cabang, dan hak akses pengguna yang sesuai.

Data suatu toko tidak boleh dapat diakses oleh toko lain tanpa dasar dan otorisasi yang sah. Kontrol ini perlu diterapkan secara konsisten pada aplikasi, API, proses backend, penyimpanan file, laporan, dan fungsi ekspor data.

## 4. Pengaturan Hak Akses Pengguna

BangunPOS mendukung pengelolaan akses berdasarkan peran dan kewenangan pengguna (Role-Based Access Control/RBAC), sesuai fitur yang tersedia.

Contoh pembagian akses dapat mencakup:

- **Owner:** mengelola pengaturan utama dan memantau informasi bisnis sesuai kewenangannya.
- **Admin:** mengelola data dan pengguna sesuai izin yang diberikan.
- **Kasir:** menjalankan aktivitas penjualan dan fungsi kasir yang diizinkan.
- **Gudang:** mengelola persediaan dan aktivitas gudang sesuai izin.
- **Pengguna lainnya:** memperoleh akses sesuai tugas dan tanggung jawabnya.

Pemilik atau administrator toko bertanggung jawab memberikan, meninjau, dan mencabut akses pengguna sesuai kebutuhan operasional. Hak akses sebaiknya diberikan berdasarkan prinsip kebutuhan minimum (least privilege).

## 5. Keamanan Akun dan Autentikasi

Kami menerapkan kontrol keamanan akun sesuai kemampuan dan konfigurasi sistem, yang dapat mencakup:

- Proses autentikasi untuk memverifikasi pengguna.
- Perlindungan kredensial akun.
- Pengaturan sesi login.
- Pembatasan akses berdasarkan status akun dan hak pengguna.
- Mekanisme pemulihan akun atau kata sandi melalui prosedur yang ditetapkan.

Pengguna bertanggung jawab menjaga kerahasiaan kata sandi, tidak membagikan kode verifikasi, serta segera melaporkan dugaan penggunaan akun tanpa izin.

## 6. Perlindungan Data dalam Transmisi dan Penyimpanan

BangunPOS berupaya menggunakan mekanisme perlindungan yang sesuai untuk menjaga data selama dikirimkan antara perangkat pengguna dan layanan, serta ketika disimpan pada infrastruktur yang digunakan.

Penerapan enkripsi, pengelolaan kunci, dan konfigurasi keamanan harus disesuaikan dengan teknologi yang benar-benar digunakan. Penggunaan koneksi HTTPS/TLS dan enkripsi pada penyimpanan dapat diterapkan sesuai cakupan serta kemampuan infrastruktur.

Tidak semua jenis data atau media penyimpanan selalu memiliki mekanisme perlindungan yang sama. Informasi lebih lanjut mengenai penerapan teknis dapat diberikan sesuai kebutuhan dan kebijakan keamanan BangunPOS.

## 7. Keamanan Infrastruktur dan Database

BangunPOS menggunakan infrastruktur teknologi untuk menjalankan aplikasi, menyimpan data, dan menyediakan layanan kepada pengguna.

Pengamanan infrastruktur dapat mencakup:

- Pembatasan akses ke server dan database.
- Penggunaan kredensial dan izin akses yang sesuai.
- Pemeliharaan aplikasi, dependensi, dan komponen sistem.
- Pemantauan kondisi layanan dan gangguan teknis.
- Pengelolaan konfigurasi agar informasi rahasia tidak terekspos.
- Pengamanan penyimpanan dokumen dan lampiran.
- Evaluasi serta perbaikan terhadap risiko keamanan yang ditemukan.

Akses internal terhadap lingkungan produksi harus dibatasi hanya kepada personel yang memerlukan akses untuk menjalankan tugasnya.

## 8. Pencadangan dan Pemulihan Data

Untuk membantu mengurangi risiko kehilangan data, BangunPOS dapat menerapkan pencadangan data (backup) sesuai kebijakan operasional dan kemampuan infrastruktur.

Pencadangan dan pemulihan dapat mencakup:

- Jadwal pencadangan data.
- Pengamanan akses terhadap salinan cadangan.
- Penyimpanan cadangan sesuai konfigurasi infrastruktur.
- Prosedur pemulihan ketika terjadi gangguan atau kehilangan data.
- Pengujian pemulihan secara berkala sesuai kebutuhan operasional.

Backup tidak selalu menjamin seluruh data dapat dipulihkan tanpa kehilangan perubahan terbaru. Frekuensi pencadangan, masa penyimpanan, dan target pemulihan mengikuti kebijakan teknis layanan yang berlaku.

## 9. Pencatatan Aktivitas dan Pemantauan

Untuk mendukung keamanan dan penelusuran aktivitas, BangunPOS dapat mencatat informasi aktivitas sistem dan pengguna, sesuai fitur yang tersedia, seperti:

- Aktivitas login dan logout.
- Perubahan data tertentu.
- Aktivitas administrasi dan pengelolaan pengguna.
- Percobaan akses yang gagal atau aktivitas tidak biasa.
- Catatan kesalahan dan gangguan aplikasi.

Catatan aktivitas digunakan untuk membantu pemantauan, pemecahan masalah, audit internal, dan investigasi insiden. Akses terhadap catatan tersebut dibatasi sesuai kebutuhan dan ketentuan yang berlaku.

## 10. Pemeliharaan dan Evaluasi Keamanan

Keamanan sistem memerlukan pemeliharaan berkelanjutan. BangunPOS berupaya melakukan evaluasi dan perbaikan keamanan sesuai kebutuhan, antara lain melalui:

- Pembaruan aplikasi dan komponen pendukung.
- Perbaikan kerentanan yang diketahui.
- Pemeriksaan konfigurasi dan hak akses.
- Peninjauan log serta indikasi aktivitas tidak wajar.
- Pengujian keamanan sesuai cakupan dan risiko sistem.
- Evaluasi terhadap penyedia infrastruktur dan layanan pendukung.

Tidak ada sistem yang dapat dijamin bebas dari seluruh risiko keamanan. Kami berupaya mengurangi risiko melalui pengendalian yang sesuai dan peningkatan keamanan secara berkelanjutan.

## 11. Penanganan Insiden Keamanan

Insiden keamanan dapat berupa akses tanpa izin, dugaan kebocoran data, kehilangan data, gangguan layanan, atau aktivitas lain yang dapat memengaruhi kerahasiaan, integritas, dan ketersediaan data.

Apabila mengetahui atau menduga adanya insiden, pengguna dapat segera melaporkannya melalui kontak resmi BangunPOS.

Dalam menangani insiden, kami akan melakukan langkah yang sesuai dengan kondisi dan tingkat risikonya, yang dapat mencakup:

1. Menerima dan mencatat laporan insiden.
2. Melakukan pemeriksaan awal dan penilaian dampak.
3. Mengambil langkah pembatasan untuk mengurangi dampak insiden.
4. Melakukan investigasi dan pemulihan layanan atau data jika diperlukan.
5. Memberikan pemberitahuan kepada pihak yang terdampak dan otoritas berwenang apabila diwajibkan oleh peraturan perundang-undangan.
6. Melakukan evaluasi dan tindakan perbaikan untuk mengurangi kemungkinan kejadian serupa.

Pemberitahuan insiden akan dilakukan sesuai ketentuan hukum yang berlaku, termasuk ketentuan mengenai pelindungan data pribadi apabila relevan.

## 12. Penggunaan Penyedia Layanan Pihak Ketiga

Untuk mendukung operasional, BangunPOS dapat menggunakan penyedia layanan pihak ketiga, seperti penyedia hosting, cloud, database, penyimpanan, pengiriman pesan, email, pembayaran, dan pemantauan sistem.

Kami berupaya memilih dan menggunakan penyedia yang sesuai dengan kebutuhan layanan serta menerapkan pengaturan akses dan perlindungan yang relevan.

Penyedia pihak ketiga dapat memiliki kebijakan dan standar keamanan masing-masing. Pemrosesan data oleh penyedia tersebut mengikuti hubungan layanan, pengaturan yang berlaku, dan ketentuan hukum terkait.

## 13. Tanggung Jawab Pengguna

Keamanan BangunPOS juga memerlukan partisipasi pengguna. Setiap pemilik akun dan pengguna bertanggung jawab untuk:

- Menggunakan kata sandi yang kuat dan tidak membagikannya.
- Tidak memberikan kode verifikasi atau kredensial kepada pihak lain.
- Menggunakan perangkat yang terlindungi dan memperbarui sistemnya.
- Keluar dari akun setelah menggunakan perangkat bersama.
- Memberikan hak akses hanya kepada pengguna yang berwenang.
- Menonaktifkan akun staf yang sudah tidak memiliki kewenangan.
- Memeriksa aktivitas dan perubahan data yang tidak biasa.
- Tidak mencoba mengakses data, akun, atau sistem milik pihak lain.
- Segera melaporkan dugaan penyalahgunaan akun atau insiden keamanan.

Pemilik akun bertanggung jawab atas aktivitas yang dilakukan melalui akun pengguna yang dikelolanya, sepanjang sesuai dengan ketentuan hukum dan perjanjian layanan.

## 14. Ketersediaan Layanan dan Batasan Keamanan

BangunPOS berupaya menjaga agar layanan dapat digunakan secara stabil. Namun, layanan berbasis internet dapat mengalami gangguan karena pemeliharaan, masalah jaringan, gangguan penyedia infrastruktur, bencana, serangan siber, atau keadaan lain di luar kendali wajar kami.

Langkah keamanan dan pencadangan mengurangi risiko, tetapi tidak menjamin bahwa layanan selalu tersedia atau bahwa kehilangan data tidak mungkin terjadi.

Ketentuan mengenai ketersediaan layanan, pemeliharaan, dukungan, dan tanggung jawab para pihak juga mengikuti Syarat dan Ketentuan Layanan BangunPOS.

## 15. Pelaporan Masalah Keamanan

Jika Anda menemukan dugaan celah keamanan, akses tidak sah, penyalahgunaan akun, atau masalah lain yang berkaitan dengan keamanan BangunPOS, segera hubungi kami melalui:

**Pengelola:** PT OEL TEKNOLOGI INFORMATIKA  
**Email Keamanan:** [Alamat Email Keamanan Resmi]  
**Email Dukungan:** [Alamat Email Dukungan]  
**Nomor Telepon/WhatsApp:** [Nomor Resmi]  
**Situs Web:** [URL Situs Resmi]

Saat melapor, sertakan penjelasan masalah, waktu kejadian, dan informasi pendukung yang relevan. Jangan menyertakan kata sandi, kode OTP, atau informasi rahasia lainnya dalam laporan.

Kami akan meninjau laporan dan menindaklanjutinya sesuai tingkat risiko serta prosedur yang berlaku.

## 16. Perubahan Kebijakan Keamanan Data

Kami dapat memperbarui Kebijakan Keamanan Data ini seiring perkembangan teknologi, perubahan fitur, peningkatan sistem, atau perubahan peraturan perundang-undangan.

Versi terbaru akan dipublikasikan melalui situs web atau aplikasi BangunPOS beserta tanggal pembaruannya. Pengguna disarankan meninjau halaman ini secara berkala.

## 17. Hubungan dengan Kebijakan Lain

Kebijakan Keamanan Data ini dibaca bersama dengan:

- **Kebijakan Privasi BangunPOS**, yang menjelaskan pengumpulan, penggunaan, penyimpanan, dan pengungkapan data pribadi.
- **Syarat dan Ketentuan Layanan BangunPOS**, yang mengatur penggunaan layanan, hak, kewajiban, dan tanggung jawab para pihak.

Jika terdapat perbedaan pengaturan, ketentuan hukum yang berlaku tetap menjadi acuan.

---

**Komitmen BangunPOS**

Kami memahami bahwa kepercayaan pelanggan dibangun melalui pengelolaan data yang bertanggung jawab. BangunPOS berkomitmen untuk terus mengevaluasi dan meningkatkan perlindungan keamanan data agar pemilik toko dapat menjalankan operasional bisnis dengan lebih tenang dan terorganisir.
