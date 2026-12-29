---
name: calm-vector-studio
description: Panduan baku produksi video explainer bergaya Calm 2D Muted Flat Vector di Remotion (30 fps).
---

# Calm Vector Studio — House Style Guidelines

## 1. Identitas Visual (Terkunci Permanen)
- **Gaya Utama:** Calm Muted Flat Vector / Nordic Editorial Illustration.
- **Konstruksi Objek:** Gunakan bentuk geometris bersih berbasis SVG tanpa garis tepi (*lineless vector*). Kedalaman objek dibentuk melalui lapisan warna bidang datar yang sedikit lebih gelap, bukan bayangan kabur.
- **Tipografi:** Gunakan huruf sans-serif modern yang bersih dengan ruang kosong (*breathing room*) yang lega serta jarak aman dari tepi layar minimal 8%.

## 2. Larangan Keras
- DILARANG menggunakan warna neon mencolok ala Kurzgesagt.
- DILARANG menggunakan hitam pekat (`#000000`) atau putih silau (`#FFFFFF`).
- DILARANG menggunakan efek pendar cahaya (*glow*), gradien menyala, maupun filter SVG berat seperti `feGaussianBlur` dan `backdrop-filter`.
- DILARANG menggunakan gerak memantul kasar (*bouncy / elastic*).

## 3. Standar Gerak & Kamera
- Kunci *frame rate* di **30 fps** (1920x1080 untuk 16:9, atau 1080x1920 untuk 9:16).
- Wajib menggunakan kurva *easing* lembut dari `src/core/motion.ts` (`CALM_EASE` atau `CALM_BEZIER`).
- Terapkan *2D multi-layer parallax* halus, pergeseran `viewBox`, dan transisi sapuan lembut antar-adegan.

## 4. Adaptasi Multi-Topik
- Selalu impor palet warna dari `src/themes/themes.ts` sesuai kategori topik:
  - `sains`: siklus alam, partikel sederhana, diagram mekanis.
  - `kesehatan`: skema organ minimalis, alur biologis bersih.
  - `sejarah`: peta wilayah, garis waktu (*timeline*), siluet arsitektur.
- Setiap video baru wajib disimpan di folder tersendiri di dalam `src/videos/<nama-topik>/` dan didaftarkan di `src/Root.tsx`.