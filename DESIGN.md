# DESIGN PawMart Static Website

## Brand
- Nama brand: PawMart.
- Tone: ramah, bersih, modern, dan hangat untuk pemilik hewan peliharaan.
- Semua UI, title, metadata, alt text, dan komentar kode harus menggunakan PawMart secara konsisten.

## Warna
- Primary CTA: biru.
  - Primary: `#2563eb`.
  - Primary dark/hover: `#1d4ed8`.
- WhatsApp/accent: hijau.
  - Accent: `#16a34a`.
  - Accent dark: `#15803d`.
  - Accent soft: `#dcfce7`.
- Section warm cream:
  - Background: `#fff8ef`.
  - Soft surface: `#fff1df`.
- Neutral dark text:
  - Ink: `#1f2937`.
  - Muted: `#5f6b7a`.
- Border/line: `#ead7c5`.

## Style
- Arah visual: modern commerce landing page yang premium, clean, dan tetap hangat sebagai pet shop PawMart.
- Layout clean dengan card rounded, shadow lembut, dan spacing lega.
- Product catalog harus terasa jelas dan mudah dibeli: badge, nama produk, deskripsi, harga, dan CTA order memiliki hierarki visual yang kuat.
- Gunakan CSS custom properties untuk token warna, radius, shadow, dan container.
- Gunakan CSS Grid/Flexbox untuk responsive layout.
- CTA utama memakai biru, bukan orange/coral.
- WhatsApp button/floating CTA memakai hijau.
- Section tertentu boleh memakai warm cream untuk membedakan area konten.

## Responsive
- Desktop: navbar horizontal, hero dua kolom, grid produk/kategori multi kolom.
- Tablet/mobile: navbar collapsible, hero satu kolom, grid menyesuaikan satu atau dua kolom.
- Tidak boleh ada horizontal overflow.

## Accessibility
- Fokus keyboard harus terlihat jelas.
- Mobile nav toggle memakai `button` dengan `aria-expanded`.
- Section memiliki heading yang dapat dirujuk `aria-labelledby` bila diperlukan.
- Gambar informatif wajib punya alt text.
