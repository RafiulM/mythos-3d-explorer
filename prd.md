# PRD — Project Requirements Document

## 1. Overview
Banyak orang ingin belajar dan mengeksplorasi dunia, namun cara tradisional seperti membaca artikel atau melihat peta 2D seringkali terasa membosankan. Aplikasi web ini bertujuan untuk menyelesaikan masalah tersebut dengan menciptakan pengalaman eksplorasi dunia digital yang interaktif dan menyenangkan. 

Pengguna dapat memutar bola dunia (Globe) 3D, memilih berbagai negara, dan menemukan informasi unik serta menarik dari negara tersebut. Pengalaman ini diperkaya dengan animasi yang halus dan aset visual berupa foto maupun objek 3D dari benda-benda khas negara yang dipilih, membuat proses belajar dan bereksplorasi menjadi sangat memukau secara visual, dapat diakses oleh semua orang, dan sepenuhnya gratis.

## 2. Requirements
- **Kinerja 3D yang Mulus:** Aplikasi harus mampu merender bola dunia 3D dan aset 3D secara lancar di browser (minimalisir *lag*).
- **Desain Responsif:** Meski berfokus pada web, tampilan harus tetap rapi dan interaktif saat dibuka melalui browser laptop maupun layar sentuh (tablet/mobile).
- **Waktu Muat Cepat:** Mengingat akan ada banyak aset 3D dan gambar, diperlukan mekanisme *loading* (pemuatan) yang baik dan efisien.
- **Tanpa Login:** Karena skala pengguna kecil (< 100 pengguna) dan sifatnya terbuka untuk semua orang, aplikasi dapat dinikmati langsung tanpa perlu proses pendaftaran atau login.

## 3. Core Features
- **Interactive 3D Globe:** Sebuah bola dunia 3D di tengah layar yang bisa diputar (di-*swipe* atau *drag*), diperbesar (*zoom*), dan berinteraksi dengan kursor pengguna.
- **Country Highlight & Selection:** Negara-negara di bola dunia akan menyala saat disorot kursor, dan dapat diklik untuk membuka informasi detailnya.
- **Discovery Panel:** Sebuah jendela atau *drawer* animasi yang muncul saat negara diklik, berisi fakta unik, sejarah singkat, atau trivia menarik tentang negara tersebut.
- **3D & Asset Viewer:** Fitur di dalam Discovery Panel yang memungkinkan pengguna melihat objek 3D khas dari negara tersebut (misal: 3D Candi Borobudur untuk Indonesia atau Menara Eiffel untuk Prancis) yang bisa diputar secara independen, atau galeri foto jika aset 3D tidak tersedia.

## 4. User Flow
1. **Landing & Loading:** Pengguna membuka website dan melihat layar *loading* animasi yang menarik sementara aset 3D sedang dimuat.
2. **Eksplorasi Globe:** Halaman utama menampilkan ruang angkasa atau latar belakang estetik dengan Globe 3D berputar perlahan di tengah. Pengguna mulai memutar dan mencari negara.
3. **Pemilihan Negara:** Pengguna mengklik salah satu negara di Globe (misalnya Jepang). Globe akan melakukan animasi pergerakan (zoom in) ke arah negara tersebut.
4. **Melihat Informasi:** Panel informasi (Discovery Panel) muncul dari samping layar, menampilkan fakta unik tentang Jepang.
5. **Berinteraksi dengan Aset:** Di dalam panel tersebut, pengguna melihat objek 3D "Baju Kimono" atau "Katana" yang bisa diputar 360 derajat.
6. **Kembali Eksplorasi:** Pengguna menutup panel, animasi Globe kembali ke posisi semula (zoom out), dan pengguna bebas memilih negara lain.

## 5. Architecture
Aplikasi ini menggunakan arsitektur monolitik modern dengan kerangka kerja *Fullstack*.  *Frontend* akan menangani semua *rendering* logika 3D (WebGL) menggunakan *client-side processing*, sedangkan *Backend* (API) akan secara dinamis memberikan data negara dan tautan ke aset (gambar/file 3D) yang disimpan.

```mermaid
flowchart TD
    User([Pengguna]) -->|Akses Browser| UI[Web Frontend \n React + Three.js]
    
    subgraph Client [Sisi Klien (Browser)]
        UI -->|Putar & Klik| Globe[3D Globe Engine]
        Globe -->|Simpan status state| State[State Management]
    end
    
    subgraph Server [Sisi Server]
        UI <-->|Fetch Data Negara \n (REST/Server Actions)| API[Next.js API Routes]
    end
    
    subgraph Data & Storage [Data & Penyimpanan]
        API <-->|Query Data| DB[(SQLite Database)]
        UI -->|Download Model/Foto| Storage[Static Storage \n Aset 3D & Gambar]
    end
```

## 6. Database Schema
Karena tidak ada sistem pengguna (login), database akan berfokus pada penyimpanan konten negara dan aset pendukungnya.

**1. Tabel `countries`**
Menyimpan informasi dasar dan fakta unik setiap negara.
- `id` (String/UUID): Primary key.
- `name` (String): Nama negara (mis., "Indonesia").
- `iso_code` (String): Kode negara 2 huruf untuk sinkronisasi peta (mis., "ID").
- `description` (Text): Penjelasan singkat atau fakta unik tentang negara.
- `latitude` (Float): Titik koordinat negara untuk memutar kamera 3D globe.
- `longitude` (Float): Titik koordinat negara.

**2. Tabel `assets`**
Menyimpan daftar benda unik (foto atau 3D) yang terkait dengan negara.
- `id` (String/UUID): Primary key.
- `country_id` (String/UUID): Foreign key yang merujuk ke tabel `countries`.
- `asset_type` (String): Tipe aset (berisi nilai: "3D" atau "PHOTO").
- `asset_url` (String): Tautan/URL letak file bernaung (.gltf/.glb untuk 3D, .png/.jpg untuk foto).
- `title` (String): Nama benda unik (mis., "Monas").
- `description` (Text): Penjelasan tentang benda tersebut.

```mermaid
erDiagram
    COUNTRIES {
        string id PK
        string name
        string iso_code
        text description
        float latitude
        float longitude
    }
    
    ASSETS {
        string id PK
        string country_id FK
        string asset_type
        string asset_url
        string title
        text description
    }
    
    COUNTRIES ||--o{ ASSETS : "memiliki"
```

## 7. Tech Stack
Berdasarkan kebutuhan web yang interaktif, visual, serta mengacu pada standar pengembangan modern yang solid dan sederhana:

- **Frontend Framework:** Next.js (App Router) - Memberikan performa yang cepat dan kemudahan *routing*.
- **3D & Animation Engine:** React Three Fiber (R3F) & Three.js (Untuk merender Globe interaktif dan model benda 3D) serta Framer Motion (Untuk animasi transisi *user interface*).
- **Styling:** Tailwind CSS & shadcn/ui - Untuk membuati panel informasi, tombol, dan pop-up yang estetik tanpa banyak membuang waktu desain.
- **Backend / API:** Next.js Server Actions / API Routes.
- **Database:** SQLite - Sangat ringan, cepat, dan lebih dari cukup untuk menampung data informasi negara skala kecil (< 100 pengguna aktif).
- **ORM:** Drizzle ORM - Untuk berinteraksi dengan database SQLite secara *type-safe* (sesuai standar TypeScript).
- **Deployment:** Vercel - Memudahkan *hosting* aplikasi Next.js langsung dari repositori kode.
- **Autentikasi (Opsional):** Better Auth - Saat ini diatur sebagai opsional/tidak aktif, namun siap digunakan jika di masa depan ada fitur *Bookmark* atau Admin Panel untuk menambah data negara.
