# Mythos 3D Explorer

Aplikasi web eksplorasi dunia interaktif: putar globe 3D, pilih negara, dan temukan fakta unik serta objek khas (model 3D & foto) dari negara tersebut. Dibangun berdasarkan [prd.md](./prd.md).

## Fitur

- **Interactive 3D Globe** — globe bisa diputar (drag/swipe), di-zoom, dan berotasi perlahan saat idle (berhenti setelah interaksi pertama). Pencahayaan realistis ala matahari dengan sisi siang/malam, plus bulan di latar belakang.
- **Country Highlight & Selection** — negara menyala saat disorot kursor; negara dengan konten tampil lebih terang. Klik untuk memilih.
- **Animasi kamera** — kamera terbang (zoom in) ke negara yang dipilih, dan kembali (zoom out) saat panel ditutup.
- **Discovery Panel** — drawer animasi (Framer Motion) berisi fakta unik negara; menjadi bottom-sheet di layar mobile.
- **3D & Asset Viewer** — model `.glb` bisa diputar 360° secara independen, atau galeri foto bila model 3D tidak tersedia. Negara di luar database mendapat fallback "belum ada data".
- **Loading screen** animasi saat data globe dimuat. Tanpa login.

## Tech Stack

Next.js 16 (App Router) · React Three Fiber + Three.js + three-conic-polygon-geometry · Framer Motion · Tailwind CSS v4 · Drizzle ORM + SQLite (better-sqlite3) · API Routes.

## Menjalankan

```bash
npm install
npm run db:push   # buat tabel di sqlite.db
npm run db:seed   # isi 14 negara + 33 aset
npm run dev
```

Buka http://localhost:3000.

## Struktur

```
app/
  api/countries/route.ts        # GET semua negara
  api/countries/[iso]/route.ts  # GET detail negara + aset
  page.tsx                      # halaman utama
components/
  Explorer.tsx                  # orkestrator state (seleksi, data)
  LoadingScreen.tsx
  globe/                        # GlobeCanvas, Countries, CameraRig, Atmosphere, Moon
  panel/                        # DiscoveryPanel (drawer), AssetViewer (3D/foto)
db/
  schema.ts                     # tabel countries & assets (sesuai PRD)
  seed.ts                       # data seed (jalankan via npm run db:seed)
lib/
  geo.ts                        # konversi lat/lng ↔ vektor 3D, peta ISO numeric→alpha-2
public/data/countries-110m.json # topojson world-atlas (di-load sekali saat startup)
public/textures/moon.jpg        # tekstur bulan (three.js examples)
```

## Data & Aset

- Bentuk negara: [world-atlas](https://github.com/topojson/world-atlas) `countries-110m` (resolusi rendah supaya render mulus).
- Model 3D: [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) — contoh demo; ganti `asset_url` di seed untuk aset sendiri.
- Foto: Wikimedia Commons (via `Special:FilePath`) dan [flagcdn.com](https://flagcdn.com).
- Menambah negara: tambahkan entri di `db/seed.ts` + pemetaan kode numerik→alpha-2 di `lib/geo.ts` (`NUMERIC_TO_ISO`), lalu `npm run db:seed`.

## Deploy (Vercel)

`sqlite.db` bersifat read-only di serverless dan disertakan lewat `outputFileTracingIncludes` (lihat `next.config.ts`). Commit file `sqlite.db` setelah seeding, lalu hubungkan repo ke Vercel. Tidak perlu environment variable.

> Catatan: karena filesystem serverless bersifat ephemeral, fitur tulis ke database (mis. admin panel) memerlukan migrasi ke Turso/LibSQL atau database hosted lain.
