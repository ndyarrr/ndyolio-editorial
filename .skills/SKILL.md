---
name: ndyolio-ui
description: Tema UI/UX "Ndyolio" (tipografi raksasa, latar putih, blok merah bata dan abu, foto hitam putih). Gunakan setiap kali membuat atau mengubah halaman, section, komponen, atau dark mode untuk website portofolio ini (Home, About, Project, Contact, dan halaman baru), walaupun pengguna tidak menyebut "tema".
---

# Ndyolio UI

Karakter: berani, editorial, playful. Judul raksasa dan blok warna solid jadi dekorasi utama. Tiap section punya perlakuan judul sendiri, tetapi warna dan font tetap sama.

## 1. Design token

Semua warna, font, dan jarak diambil dari token ini. Jangan menulis nilai hex langsung di komponen.

```css
@import url('https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap');

:root {
  --bg: #ffffff;
  --text: #20201e;
  --text-muted: #77766f;
  --accent: #b74735;
  --on-accent: #ffffff;
  --panel: #776f6f;
  --on-panel: #e5e1d7;
  --shadow: #000000;
  --field: #d9d9d9;
  --divider: #b08253;
  --fs-mega: clamp(4rem, 10vw, 12rem);       /* ABOUT, SKILLS, PROJECT */

  --font: 'Google Sans', 'Figtree', system-ui, sans-serif;

  --fs-display: clamp(3.5rem, 6.67vw, 8rem);   /* nama / judul hero */
  --fs-h1: clamp(2.75rem, 5vw, 6rem);
  --fs-h2: clamp(1.75rem, 3.33vw, 4rem);
  --fs-nav: clamp(1rem, 1.67vw, 2rem);
  --fs-body: clamp(1rem, 1.56vw, 1.875rem);

  --space-1: .5rem;
  --space-2: 1.25rem;
  --space-3: 2.5rem;
  --space-4: clamp(1.5rem, 5.8vw, 7rem);       /* margin samping konten */

  --radius-card: 40px;    /* kartu project */
  --radius-btn: 20px;     /* tombol form */
  --radius-pill: 999px;   /* pilihan topic */
}

/* Usulan: screenshot hanya menunjukkan light mode */
[data-theme="dark"] {
  --bg: #161615;
  --text: #f2f0ea;
  --text-muted: #a5a39b;
  --panel: #3a3636;
  --shadow: #f2f0ea;
}

body { margin: 0; background: var(--bg); color: var(--text); font-family: var(--font); }
*, *::before, *::after { box-sizing: border-box; }
```

## 2. Tipografi
- Satu font untuk semua. Judul weight 500, isi weight 400.
- Judul section: HURUF KAPITAL, `--fs-mega`. Subjudul `--text-muted`.
- Teks isi dan navigasi: Title Case atau sentence case.

## Komponen dasar
```css
.nav a { color: var(--text); font-size: var(--fs-nav); text-decoration: none; border-bottom: 2px solid transparent; }
.nav a[aria-current="page"] { border-color: currentColor; }
.logo { width: 60px; height: 60px; display: grid; place-items: center; background: var(--accent); color: var(--on-accent); box-shadow: 3px 3px 0 var(--shadow); }
.btn { padding: 1.5rem 3rem; border: 0; background: var(--accent); color: var(--on-accent); font: inherit; font-size: var(--fs-body); cursor: pointer; }
.panel { background: var(--panel); color: var(--on-panel); padding: var(--space-2); font-size: var(--fs-body); }
.title-mega { font-size: var(--fs-mega); font-weight: 500; text-transform: uppercase; line-height: 1; margin: 0; }
.project-card { border-radius: var(--radius-card); background: var(--accent); color: var(--on-accent); aspect-ratio: 16 / 9; overflow: hidden; }
.pill { border: 0; border-radius: var(--radius-pill); background: var(--field); color: #20201e; padding: .75rem 2rem; }
.field input, .field textarea { width: 100%; border: 0; border-bottom: 8px solid var(--text); background: transparent; color: var(--text); font: inherit; }
.portrait { filter: grayscale(1) contrast(1.05); object-fit: contain; object-position: bottom; }
```

## 3. Section (acuan 1920 × 1080)

Urutan: Home, About, Skills, Project, Contact. Skills tidak punya menu sendiri; anggap bagian dari About.

### Home
Nav kiri, logo "Ndyolio" kanan (kotak merah, bayangan keras 3px). Tiga kolom: nama satu kata per baris + panel abu, foto grayscale menempel di bawah, "Welcome" + tombol Download CV. Fade blur di dasar layar.

### About
Grid tiga kolom, kira-kira 1 : 4 : 6.
- Kolom 1: "ABOUT" vertikal, dibaca dari bawah ke atas (`writing-mode: vertical-rl; transform: rotate(180deg)`), letter-spacing lebar, setinggi layar.
- Kolom 2: blok gambar abu (±600 × 550), lalu "Based in" dan "What I do".
- Kolom 3: sapaan, subjudul muted, paragraf, lalu blok gambar merah mengisi sisa tinggi.

### Skills
- "SKILLS" raksasa di kiri, sebaris dengan strip merah (tinggi ±145px) berisi logo + nama teknologi, dipisah garis `--divider` 4px.
- Di bawahnya kolase gambar ±355 × 365, berselang-seling naik turun sekitar 200px, saling menimpa, keluar sampai tepi layar.
- Blok warna-warni di desain (kuning, merah, hijau, magenta, teal) adalah placeholder gambar, BUKAN bagian palet. Ganti dengan gambar asli; jika belum ada, pakai `--panel`.

### Project
- Bar gelap `--text` berisi "PROJECT" dengan huruf disebar penuh. Huruf menonjol keluar bar: bagian di dalam bar putih, di luar bar gelap (dua lapis teks dengan `clip-path`, atau `mix-blend-mode: difference`).
- Carousel: kartu tengah besar 16:9 (±1270 × 720), kartu samping lebih pendek dan terpotong tepi layar. Radius `--radius-card`.
- Isi di kiri bawah kartu: nama project, deskripsi, tanggal (putih). Jika ada gambar, beri lapisan gelap di bawah teks.
- Carousel bisa digeser, diklik, dan dipakai dengan keyboard.

### Contact
- "LET'S CONNECT!" dengan garis bawah tebal 12px, lalu subjudul muted.
- Dua kolom: kiri tiga blok sosial media merah (ikon + nama); kanan pilihan Topic (pill `--field`), Name dan Email sebaris, Message, tombol Send abu selebar form.
- Input hanya garis bawah 8px `--text`. Label wajib tetap ada.
- "Instagram" tiga kali adalah placeholder. Pakai akun asli.

## 4. Hierarki: agent boleh menyesuaikan
Desain di atas adalah arah, bukan ukuran mati. Jika urutan baca kurang jelas, agent boleh mengubah ukuran, jarak, weight, dan posisi.

Urutan tiap section: (1) judul, (2) konten utama atau aksi, (3) subjudul, (4) detail.

Perbaikan yang disarankan:
- About: "Based in" dan "What I do" hampir sebesar "Hello, I'm Fandy". Kecilkan ke ±32px.
- Contact: perkecil subjudul (±32px) dan label form (±24px).
- Contact: tombol Send abu mirip tombol nonaktif, sementara blok sosial merah lebih menonjol. Jadikan Send `--accent`, dan blok sosial lebih ramping.
- Jarak dalam satu kelompok lebih rapat daripada jarak antar kelompok.

Yang tidak boleh diubah: font, palet, gaya judul tiap section, dan foto hitam putih. Setelah menyesuaikan, jelaskan singkat apa yang diubah dan alasannya.

## 5. Responsif dan aksesibilitas
- Di bawah 900px: satu kolom. "ABOUT" jadi horizontal, kolase jadi grid 2 kolom, carousel satu kartu, huruf "PROJECT" dirapatkan.
- Tinggi section `min-height: 100svh`, boleh lebih panjang.
- Fokus keyboard terlihat: `outline: 3px solid var(--accent)`.
- Hormati `prefers-reduced-motion`.
- Teks kecil di atas `--panel` pakai latar `#665f5f` agar terbaca.

## 6. Cek sebelum selesai
1. Warna memakai token.
2. Judul tiap section sesuai gayanya.
3. Rapi di 375px, 768px, 1920px; tanpa scroll horizontal.
4. Data asli dipakai; yang belum ada ditandai `[placeholder]`.
5. Ejaan: "Contact", "Portfolio".