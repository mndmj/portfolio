# Panduan Edit Data Portfolio Arul

Dokumen ini menjelaskan lokasi data yang paling sering kamu ubah di project portfolio.

## 1. Judul Website dan SEO

File:

```txt
index.html
```

Yang bisa diedit:

```html
<title>Arul -- Web Developer</title>
<meta name="description" content="..." />
<meta name="keywords" content="..." />
<meta name="author" content="..." />
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
```

Gunakan bagian ini untuk mengubah judul tab browser, deskripsi Google, keyword, author, dan preview saat link dibagikan.

## 2. Data Utama Halaman

File:

```txt
src/App.tsx
```

Sebagian besar konten halaman ada di bagian atas file ini.

## 3. Foto Hero / Portrait

File:

```txt
src/App.tsx
```

Cari:

```ts
const portrait = '...';
```

Ganti URL di dalam tanda petik untuk mengganti gambar karakter utama di Hero Section.

## 4. Gambar Dekorasi About

File:

```txt
src/App.tsx
```

Cari:

```ts
const aboutImages = [
  ...
];
```

Format datanya:

```ts
['URL_GAMBAR', 'CLASS_POSISI_DAN_UKURAN', delayAnimasi, arahMasukX]
```

Yang aman diedit:

- URL gambar
- ukuran seperti `w-[120px]`, `sm:w-[160px]`, `md:w-[210px]`
- posisi seperti `top-[4%]`, `left-[1%]`, `right-[4%]`

## 5. Gambar Marquee GIF

File:

```txt
src/App.tsx
```

Cari:

```ts
const marqueeImages = [
  ...
];
```

Ganti, tambah, atau urutkan URL GIF di bagian ini.

Catatan:

- 11 gambar pertama masuk row 1.
- Sisanya masuk row 2.
- Kalau ingin row tetap seimbang, usahakan jumlah row 1 dan row 2 tidak terlalu jauh.

## 6. Data Services

File:

```txt
src/App.tsx
```

Cari:

```ts
const services = [
  ['01', '3D Modeling', 'Deskripsi...'],
  ...
];
```

Format datanya:

```ts
['NOMOR', 'NAMA_SERVICE', 'DESKRIPSI_SERVICE']
```

Contoh edit:

```ts
['01', 'Web Development', 'Membangun website modern, cepat, dan responsive.']
```

## 7. Data Projects

File:

```txt
src/App.tsx
```

Cari:

```ts
const projects = [
  ...
];
```

Format tiap project:

```ts
{
  number: '01',
  category: 'Client',
  name: 'Nextlevel Studio',
  images: [
    'URL_GAMBAR_1',
    'URL_GAMBAR_2',
    'URL_GAMBAR_3',
  ],
}
```

Yang bisa diedit:

- `number`: nomor project
- `category`: label seperti `Client`, `Personal`, atau lainnya
- `name`: nama project
- `images`: 3 gambar untuk card project

Catatan:

- Gambar 1 dan 2 muncul di kolom kiri.
- Gambar 3 muncul besar di kolom kanan.
- Pakai URL gambar yang bisa diakses publik.

## 8. Teks Navbar

File:

```txt
src/App.tsx
```

Cari:

```tsx
{['About', 'Price', 'Projects', 'Contact'].map((item) => (
```

Ubah teks di array itu untuk mengganti menu navigasi.

Catatan:

Link otomatis memakai huruf kecil dari teks menu. Contoh `Projects` menjadi `#projects`.

## 9. Teks Hero

File:

```txt
src/App.tsx
```

Cari teks:

```tsx
Hi, i&apos;m Arul
```

dan:

```tsx
a 3d creator driven by crafting striking and unforgettable projects
```

Ubah bagian ini untuk mengganti headline dan kalimat pendek di Hero Section.

## 10. Teks About

File:

```txt
src/App.tsx
```

Cari:

```tsx
<AnimatedText text="With more than five years ..."
```

Ubah isi `text="..."` untuk mengganti paragraf About.

## 11. Label Button

File:

```txt
src/App.tsx
```

Cari:

```tsx
function ContactButton()
```

Ubah:

```tsx
Contact Me
```

Cari juga:

```tsx
function LiveProjectButton()
```

Ubah:

```tsx
Live Project
```

## 12. Warna dan Font Global

File:

```txt
src/style.css
```

Yang bisa diedit:

```css
background: #0C0C0C;
font-family: "Kanit", sans-serif;
```

Gradient heading:

```css
.hero-heading {
  background: linear-gradient(180deg, #646973 0%, #BBCCD7 100%);
}
```

Gradient button:

```css
.contact-button {
  background: linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%);
}
```

## 13. Ukuran, Spacing, dan Responsive

File:

```txt
src/App.tsx
```

Ukuran layout banyak memakai Tailwind class, misalnya:

```txt
text-[14vw]
sm:text-[15vw]
md:text-[16vw]
lg:text-[17.5vw]
```

Arti breakpoint:

- tanpa prefix: mobile/default
- `sm:` mulai 640px
- `md:` mulai 768px
- `lg:` mulai 1024px

## 14. Setelah Edit Data

Jalankan:

```bash
npm run build
```

Kalau ingin preview lokal:

```bash
npm run dev -- --host 127.0.0.1
```

Lalu buka URL yang muncul di terminal, biasanya:

```txt
http://127.0.0.1:5173
```

atau port berikutnya seperti:

```txt
http://127.0.0.1:5174
```
