# Nusa Group — Prototype Manager (MG01–MG04)
Kelompok pionir666 · UX Designer 3: Ardhian Fadli Rabbani (20230140156)

Prototype multi-halaman (HTML, CSS, JavaScript biasa, tanpa framework dan tanpa build).
Buka `index.html` (atau `venue.html`) di Chrome/Edge. Bisa dibuka langsung dari folder, tanpa server dan tanpa internet.

## Halaman
| Berkas | Fitur | Logika |
|---|---|---|
| `venue.html` | MG01 Daftar venue + ringkasan Ballroom | `js/pages/venue.js` |
| `venue-ubah.html?id=mr2` | MG01 Ubah venue (id: aud, mr1, mr2, og) | `js/pages/venue-ubah.js` |
| `ballroom.html?c=G` | MG02 Konfigurasi Ballroom (c: A, B, G) | `js/pages/ballroom.js` |
| `penutupan.html` | MG03 Penutupan venue | `js/pages/penutupan.js` |
| `monitoring.html` | MG04 Monitoring persiapan | `js/pages/monitoring.js` |
| `monitoring-detail.html?id=r1` | MG04 Detail persiapan (id: r1–r5) | `js/pages/monitoring-detail.js` |
| `docs/style-guide.html` | Style guide dan komponen reusable | — |

## Peran dan ganti peran
Proyek ini memuat dua peran. Klik profil di ujung kanan topbar untuk berpindah.
- **Manager**: halaman di root (`venue.html`, `ballroom.html`, `penutupan.html`, `monitoring.html`, dst.).
- **Reservation Officer** (dari branch hyewon): seluruhnya di `reservation-officer/`, dengan CSS dan JS sendiri. Dipisah folder karena beberapa nama berkas sama dengan milik Manager.
- Menu ganti peran: `js/core/role.js` dan `css/role.css`, dipakai kedua sisi. Peran baru ditambah lewat daftar `ROLES`.
- Data kedua peran masih terpisah: Manager di sessionStorage, Reservation Officer di localStorage.

## Struktur
```
css/        tokens.css (token desain --n-*), components.css (komponen .n-*), fonts.css
assets/fonts/  Inter dan DM Sans (lokal)
js/analytics.js  Microsoft Clarity (hanya aktif di domain production)
js/core/    kode dasar semua halaman
  utils.js    fungsi bantu (esc, rupiah, tanggal)
  icons.js    ikon SVG
  art.js      ilustrasi placeholder (pengganti foto)
  data.js     data demo dari SRS + tanggal demo (28 Des 2026)
  store.js    penyimpanan antar halaman (sessionStorage), flash message, reset
  ui.js       komponen tampilan (pill, field, alert, topbar, dialog, toast)
  app.js      runtime: render, event umum, go() dengan penjaga perubahan belum disimpan
js/shared/  dipakai lebih dari satu halaman
  editor.js        editor venue/konfigurasi (MG01 ubah + MG02): draft, validasi, foto, layout, fasilitas
  reservations.js  aturan progres dan "mendekati waktu"
js/pages/   satu berkas logika per halaman (objek Page + App.mount(Page))
docs/       style guide
tes/        uji otomatis Playwright
```

## Cara kerja singkat
- Tiap halaman mendefinisikan `Page = { view(), overlay?(), actions:{...}, onInput?, ... }` lalu `App.mount(Page)`.
- Aksi tombol memakai atribut `data-act="nama-aksi"` dan dipetakan ke `Page.actions['nama-aksi']`.
- Data demo disimpan di sessionStorage selama tab terbuka. Tautan "Reset data demo" di kaki halaman mengembalikan data awal.
- Pindah halaman saat ada perubahan belum disimpan memunculkan dialog konfirmasi.

## Publikasi untuk UX testing (GitHub, Vercel, Clarity)
Prototype ini situs statis: tanpa build, tanpa database.
1. Buat repository GitHub (mis. `nusa-manager-pionir666`) dengan isi folder ini di root repo (jangan ada folder proyek di dalam folder proyek). `.gitignore` sudah disiapkan.
2. Di Vercel: New Project, pilih repository tersebut, Framework Preset `Other`, Root Directory `./`, Build/Output/Install Command dikosongkan, tanpa environment variable. Pakai plan Hobby (non-komersial).
3. Di Microsoft Clarity: buat project Website dengan URL production Vercel, ambil Project ID.
4. Buka `js/analytics.js`, isi `CLARITY_ID` dan sesuaikan `PRODUCTION_HOSTS` dengan domain Vercel, lalu commit dan push. Vercel akan redeploy otomatis.
5. Buka domain production di browser biasa, lakukan satu sesi uji, tunggu rekaman muncul di Clarity.
Saat menganalisis, filter Entry URL production dan browser manusia; abaikan HeadlessChrome dan URL preview. Beritahu responden bahwa interaksi direkam.

## Menjalankan uji (opsional)
Perlu Node.js dan Playwright: `npm install` lalu `npx playwright install chromium`, kemudian `npm test`.

## Catatan
- Foto venue adalah ilustrasi placeholder. Fitur foto (JPG/PNG, maks. 2 MB, maks. 4 foto) adalah asumsi desain, tidak ada di SRS.
- Tanggal "hari ini" dikunci 28 Des 2026 agar peringatan "mendekati waktu" selalu sama.
