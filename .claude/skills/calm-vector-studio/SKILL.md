---
name: calm-vector-studio
description: Panduan baku produksi video explainer bergaya Calm 2D Flat 2.0 Vector dengan pencahayaan geometris di Remotion (30 fps).
---

# Calm Vector Studio — House Style Guidelines

## 1. Identitas Visual (Terkunci Permanen)
- **Gaya Utama:** Calm Muted Flat 2.0 Vector / Nordic Editorial Illustration.
- **Konstruksi Objek:** Gunakan bentuk geometris bersih berbasis SVG tanpa garis tepi (*lineless vector*).
- **Tipografi:** Gunakan huruf sans-serif modern yang bersih dengan ruang kosong (*breathing room*) lega, jarak aman dari tepi layar minimal 8%, serta dilarang membiarkan elemen bergerak menabrak keterbacaan teks utama.

## 2. Standar Pencahayaan Geometris (Flat 2.0 Lighting — WAJIB)
Setiap adegan wajib menetapkan **satu arah sumber cahaya utama yang konsisten** menggunakan 4 teknik vektor ringan:
1. **Half-Split Cel Shading:** Belah setiap objek hero menjadi sisi terang (menghadap cahaya) dan sisi bayangan (15–22% lebih gelap dengan warna dingin/hangat selaras).
2. **Specular Highlight:** Berikan aksen garis kilau membulat tipis (*pill highlight*) pada tepi objek yang menghadap langsung ke sumber cahaya.
3. **Contact Shadow:** Setiap objek yang berpijak di tanah atau air wajib memiliki bayangan kontak berbentuk elips datar tepat di bawah dasarnya.
4. **Ambient Spotlight & Rim Light:** Gunakan lingkaran *halo* berlapis transparan pada latar belakang serta garis tepi terang tipis (*rim highlight*) pada puncak bukit atau punggung objek untuk membangun kedalaman ruang.


5. **Strict ClipPath Masking:** Seluruh bidang bayangan (*cel-shading*) dan *rim light* pada objek melengkung (bukit, awan, organ, atau siluet) WAJIB dibungkus di dalam <clipPath> yang identik dengan bentuk induknya agar pencahayaan tidak pernah bocor atau bergeser saat bergerak.

## 3. Larangan Keras
- DILARANG menggunakan warna neon menyala, hitam pekat (`#000000`), atau putih silau (`#FFFFFF`).
- DILARANG menggunakan filter SVG berat seperti `feGaussianBlur` dan `backdrop-filter`.
- DILARANG menggunakan gerak memantul kasar (*bouncy / elastic*).

## 4. Standar Gerak & Adaptasi Multi-Topik
- Kunci *frame rate* di **30 fps** dengan kurva halus dari `src/core/motion.ts` (`CALM_EASE` / `CALM_BEZIER`).
- Selalu impor palet warna dari `src/themes/themes.ts` (`sains`, `kesehatan`, `sejarah`) dan simpan setiap video baru di `src/videos/<nama-topik>/`.