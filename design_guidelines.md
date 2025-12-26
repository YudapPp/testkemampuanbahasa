# Panduan Desain: Website Belajar Huruf Jepang

## Pendekatan Desain

**Referensi**: Kombinasi Duolingo (engagement), Linear (modernitas), dan prinsip desain Jepang (presisi & kesederhanaan)

**Prinsip Inti**: Pembelajaran yang menyenangkan melalui visual yang bersih, hierarki yang jelas, dan interaksi intuitif

## Elemen Desain Inti

### A. Typography
- **Display (Headlines)**: Inter/Poppins Bold, 3xl-5xl untuk judul utama
- **Japanese Characters**: Noto Sans JP, 6xl-8xl untuk karakter belajar (sangat besar, jelas)
- **Body Text**: Inter Regular, base-lg untuk konten
- **Romanization**: Inter Medium, sm untuk romaji/keterangan
- **Button Text**: Inter Semibold, base

### B. Layout System
Spacing units: **2, 3, 4, 6, 8, 12, 16, 24**
- Padding standar: p-6, p-8
- Card spacing: space-y-4, gap-6
- Section padding: py-12, py-16

### C. Component Library

**Navigation**
- Header transparan blur dengan logo + mode toggle (light/dark)
- Max-width container (max-w-6xl)
- Mobile: hamburger menu dengan slide-in panel

**Hero Section**
- Full viewport height (min-h-screen) dengan gradient background image
- Centered content: Judul besar, tagline, CTA button dengan backdrop blur
- Floating character elements (hiragana/katakana) sebagai dekorasi

**Category Selection Cards**
- Grid 3 kolom (grid-cols-1 md:grid-cols-3)
- Oversized cards dengan:
  - Ikon kategori besar di atas (Hiragana あ, Katakana カ, Kanji 字)
  - Judul kategori bold
  - Jumlah karakter (e.g., "46 karakter")
  - Progress indicator bar
  - Hover: subtle lift (transform scale-105)

**Character Display (Pembelajaran)**
- Centered layout dengan karakter raksasa (text-8xl-9xl)
- Card dengan shadow dan rounded corners (rounded-2xl)
- Informasi dibawah: Romaji, arti, contoh penggunaan
- Navigation arrows kiri-kanan
- Progress dots indicator

**Quiz Interface**
- Pertanyaan karakter besar di atas
- Grid pilihan jawaban 2x2 (grid-cols-2 gap-4)
- Button pilihan: Lebar penuh, padding besar (p-6), rounded-xl
- Feedback instant: hijau (benar), merah (salah) dengan animasi subtle
- Score counter di top-right
- Next button setelah jawaban

**Mode Toggle**
- Floating icon button (sun/moon) di top-right
- Rounded-full dengan backdrop blur
- Smooth transition tanpa page reload

**Footer**
- Simple, centered
- Links: Tentang, Kontak, Panduan
- Copyright text kecil (text-sm)

### D. Animations
**Minimal dan purposeful**:
- Character card entrance: fade-in + slide-up (0.3s)
- Quiz feedback: scale pulse (0.2s)
- Category hover: lift transform (0.2s)
- Mode toggle: fade transition (0.3s)

## Images

**Hero Background Image**: 
Deskripsi: Abstract gradient dengan nuansa Jepang modern - perpaduan soft pink, purple, dan blue dengan subtle geometric patterns atau brush stroke elements. Harus mendukung text overlay dengan kontras baik.
Placement: Full-width background dengan overlay gelap (dark mode) atau terang (light mode) untuk readability.

**Hero CTA Button**: Background blur (backdrop-blur-md) dengan border subtle, text putih/gelap tergantung mode.

**Category Icons**: Gunakan Japanese characters sebagai ikon utama (bukan gambar eksternal) - styling besar dan bold.

**No additional images needed** - fokus pada tipografi karakter Jepang sebagai elemen visual utama.

## Catatan Khusus

- **Character-First Design**: Karakter Jepang adalah hero visual - tampilkan besar, jelas, dengan spacing generous
- **Responsive Priority**: Mobile-first dengan card stacking
- **Accessibility**: High contrast ratios untuk character display, keyboard navigation untuk quiz
- **Dark Mode**: Konsisten di semua komponen, background gelap dengan text terang, karakter tetap prominent