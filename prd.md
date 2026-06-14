# PRD PawMart Static Website

## Ringkasan
PawMart adalah website static pet shop untuk menampilkan produk, layanan, promo, tips perawatan, testimoni, serta informasi kontak/lokasi. Website harus dapat dibuka langsung dari `index.html` tanpa build step atau dependency eksternal.

## Tujuan
- Memberikan landing page pet shop yang informatif, ramah pengguna, dan responsif.
- Memudahkan pengunjung mencari produk berdasarkan kata kunci dan kategori.
- Memudahkan pemesanan melalui tombol WhatsApp dengan pesan otomatis.

## Batasan Teknologi
- Hanya menggunakan HTML, CSS, dan Vanilla JavaScript.
- Tidak menggunakan React, Next.js, Vue, Tailwind, Bootstrap, jQuery, backend, database, payment gateway, package manager, atau dependency eksternal.
- Semua file asset harus lokal.

## Requirement Konten
Website wajib memiliki:
- Navbar responsive.
- Hero section dengan gambar hewan lokal.
- Kategori produk.
- Produk unggulan.
- Search produk.
- Filter kategori.
- Layanan pet shop.
- Promo.
- Tips perawatan hewan.
- Testimoni.
- Kontak dan lokasi.
- Footer.
- Tombol WhatsApp order dengan pesan otomatis.

## Requirement Fungsional
- Website dapat dibuka langsung dari `index.html`.
- Search dan filter kategori bekerja bersamaan.
- Tombol WhatsApp membuka URL WhatsApp dengan pesan otomatis yang sudah di-encode.
- Nomor WhatsApp mudah diganti dari satu constant di `script.js`.
- Navbar mobile dapat dibuka/ditutup dan menutup setelah link dipilih.

## Requirement Aksesibilitas dan Kualitas
- Semua gambar memiliki alt text yang bermakna.
- Menggunakan semantic HTML dan landmark yang jelas.
- Kontrol interaktif memakai elemen native seperti `button`, `input`, `select`, dan `a`.
- Tidak ada error JavaScript.
- Layout rapi di desktop dan mobile.
