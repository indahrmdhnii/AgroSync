# AgroSync · Landing Page

Landing page untuk **AgroSync**, aplikasi pemantau kebun hidroponik dari handphone.
Satu file HTML yang interaktif: pengunjung bisa mencoba demo aplikasi di handphone
yang tersambung langsung ke kebun 3D. Ada juga halaman terpisah `demo/` berisi aplikasi
AgroSync yang asli (build web Flutter, data contoh) untuk dicoba langsung di browser.

Buka `dist/index.html` di browser untuk melihat hasilnya.

Landing page tampil dalam **bahasa Inggris** secara bawaan (`/`), dan bisa dialihkan ke
**bahasa Indonesia** (`/id/`) lewat tombol EN/ID di menu. Pilihan bahasa diingat di browser.
Halaman `demo/` (aplikasi asli) tetap berbahasa Indonesia.

## Isi halaman

- **Pembuka**: animasi Ago dan Tata menyapa, lalu pengunjung memilih pemandu.
- **Masalah umum**: tiga kartu masalah yang bisa dibalik untuk melihat solusinya,
  ditemani maskot yang ekspresinya ikut berubah.
- **How it works**: demo 5 langkah (sehat, ada masalah, siram dari jauh, kamera, panen).
  Handphone dan kebun 3D bergerak bersamaan. Ada tangan penunjuk dan opsi lewati tutorial.
- **Coba aplikasinya**: tombol ke halaman `demo/` (aplikasi asli), dengan pratinjau dua layar.
- **Fitur**: enam fitur yang bisa langsung dicoba.
- **Sehari bareng AgroSync**: empat momen dengan checklist misi.
- **Tanya jawab**: Tata dan Ago menjawab lewat obrolan.
- **Hadiah**: 7 misi, pot mini di navbar yang tumbuh, aksesori untuk pemandu,
  dan 30 stiker WhatsApp (PNG 512×512) yang bisa diunduh satu per satu atau sekaligus (ZIP).
- Mode terang/gelap, ramah handphone, dan mendukung pengaturan gerakan dikurangi.

Semua angka di demo adalah data contoh.

## Halaman demo aplikasi (`dist/demo/`)

- `dist/demo/index.html`: pembungkus. Di laptop aplikasi tampil di bingkai HP dengan panduan
  singkat dan tombol "Mulai ulang demo"; di HP aplikasi tampil layar penuh.
  Halaman ini butuh server (misalnya `python3 -m http.server -d dist`), karena browser
  tidak memuat WebAssembly dari `file://`.
- `dist/demo/app/`: hasil `flutter build web` aplikasi AgroSync (flavor dummy).
- `dist/demo/pratinjau-1.webp`, `pratinjau-2.webp`: screenshot Beranda dan Ringkasan kebun.

Membangun ulang dari kode aplikasi (Flutter 3.50.3), di folder aplikasi.
Jangan sertakan `mqtt.json` atau `--dart-define-from-file`: demo tidak butuh kredensial apa pun.

```bash
flutter build web -t lib/main_dummy.dart --release --dart-define=BINGKAI_HP=true --no-web-resources-cdn --base-href /demo/app/
```

Lalu salin `build/web` ke `dist/demo/app`, ganti `<base href="/demo/app/">` di
`dist/demo/app/index.html` menjadi `<base href="./">` (supaya jalan juga di GitHub Pages),
dan hapus berkas yang tidak dipakai: `canvaskit/skwasm*`, `canvaskit/wimp*`,
`canvaskit/webparagraph`, `*.symbols`, `flutter.js.map`.

## Struktur

```
src/
  body.html     isi halaman
  styles.css    gaya (token warna terang/gelap)
  art.js        gambar SVG: logo, maskot, ekspresi, aksesori, ikon, emoji 3D
  hp.js         tiruan aplikasi di handphone
  kebun3d.js    kebun 3D (Three.js r128)
  hadiah.js     misi, pot mini, aksesori, stiker, unduhan PNG/ZIP
  demo.js       alur demo, pemandu, pilih karakter, tema, dan interaksi lain
  tim.js        bagian Tim: memuat karakter chibi 3D (tim/*.glb) saat bagian itu mendekati layar
  bahasa.js     tombol EN/ID: menyimpan pilihan bahasa
bahasa/
  en_teks.py    kamus terjemahan Indonesia → Inggris untuk landing page
build.py        menggabungkan src/ menjadi satu file HTML (lalu diringkas)
tool/           kecilkan.mjs: peringkas HTML/CSS/JS; bahasa.mjs: penerjemah saat build
dist/index.html hasil build bahasa Inggris (bawaan)
dist/id/        hasil build bahasa Indonesia
dist/favicon.*  ikon tab browser dari logo AgroSync (.svg, .ico, apple-touch-icon.png, favicon-32.png)
dist/demo/      demo aplikasi asli (lihat "Halaman demo aplikasi")
dist/tim/       foto anggota tim (.webp), karakter chibi 3D (.glb, sudah di-quantize) dan GLTFLoader r128
cek/            tes otomatis dengan Playwright
```

## Build

Sekali saja, pasang alat peringkas:

```bash
npm install
```

Lalu build:

```bash
python3 build.py src dist/index.html
```

Sekali build menghasilkan dua halaman: `dist/index.html` (Inggris) dan `dist/id/index.html`
(Indonesia). Teks di `src/` tetap ditulis dalam bahasa Indonesia; versi Inggris dibuat dengan
mengganti teks memakai kamus `bahasa/en_teks.py`:

- `TEKS`: teks utuh (isi elemen HTML, string/template JavaScript, atribut seperti `aria-label`).
- `MENTAH`: penggantian potongan teks apa adanya, untuk teks yang tersusun dari beberapa bagian.

Kalau menambah atau mengubah teks di `src/`, tambahkan terjemahannya di kamus itu.
Build akan memberi peringatan kalau ada entri kamus yang tidak terpakai (biasanya karena
teks sumbernya berubah). Teks yang lupa diterjemahkan akan tetap tampil dalam bahasa
Indonesia di `dist/index.html`, jadi buka halaman itu dan periksa bagian yang diubah.

Hasilnya diringkas (`tool/kecilkan.mjs`): komentar dibuang, spasi dipadatkan, dan nama
fungsi/variabel JavaScript diganti nama pendek, supaya kode di situs sulit dibaca.
Kode yang rapi tetap ada di `src/`. Pakai `--asli` kalau butuh hasil yang tidak diringkas,
misalnya untuk tes di `cek/` yang memanggil fungsi halaman secara langsung:

```bash
python3 build.py src dist/index.html --asli
```

Pakai `--potongan` kalau butuh isi halaman saja (tanpa `<html>`/`<head>`),
misalnya untuk ditempel ke Artifact claude.ai:

```bash
python3 build.py src dist/potongan.html --potongan
```

Cek sintaks JavaScript hasil gabungan:

```bash
node --check gabung.js
```

## Tes

Tes memakai Playwright + Chromium dan membuka `dist/id/index.html` (versi Indonesia) langsung.
Build dulu dengan `--asli`, lalu build ulang tanpa `--asli` sebelum commit.
Three.js diambil dari salinan lokal supaya tes tidak bergantung ke CDN:

```bash
mkdir -p vendor
curl -L -o vendor/three-r128.min.js https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
```

Contoh menjalankan tes:

```bash
node cek/adegan.js 390 844 light no-preference R1   # demo 5 langkah
node cek/otomatis.js                                # putar otomatis
node cek/hadiah.js 1280 900 light HD                # misi, stiker, unduh PNG/ZIP
node cek/pilih.js 390 844 dark PH                   # pilih pemandu dan tema
```

Screenshot hasil tes tersimpan di `cek/` (tidak ikut di-commit).

## Deploy

Halaman ini statis (`dist/index.html` dan `dist/id/index.html`), jadi tidak perlu proses build di server.

**Vercel**: impor repositori ini. `vercel.json` sudah mengarahkan Vercel ke folder `dist`,
jadi biarkan Framework Preset = Other dan kosongkan Build Command.
Kalau sebelumnya Output Directory di Project Settings pernah diisi lain, ubah jadi `dist`.

**GitHub Pages**: Settings → Pages → Deploy from a branch → `main` / root,
lalu buka `https://<username>.github.io/<repo>/dist/`.

Setiap kali `src/` diubah, jalankan lagi `python3 build.py src dist/index.html`
lalu commit `dist/index.html` dan `dist/id/index.html`.

## Catatan teknis

- Library dari CDN: Three.js r128 (cdnjs) dan huruf Fredoka, Inter, Poppins (Google Fonts).
- Kalau WebGL tidak tersedia atau pengunjung memilih gerakan dikurangi,
  kebun tampil sebagai ilustrasi datar.
- Pilihan pemandu, tema, tutorial, dan progres hadiah disimpan di `localStorage` browser.
- Unduhan stiker memakai kemampuan `downloads` saat dibuka di claude.ai,
  dan tautan unduhan biasa di tempat lain.
