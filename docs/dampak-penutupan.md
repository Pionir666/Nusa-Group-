# Dampak penutupan venue (MG03): catatan untuk engineer

Cara kerja di prototype ada di `js/pages/penutupan.js`. Bagian server di bawah ini adalah usulan, bukan isi SRS.

## Kapan diperiksa
1. **Otomatis di form**, setelah venue, tanggal mulai, jam mulai, tanggal selesai, dan jam selesai terisi dan waktu selesai sesudah waktu mulai. Alasan penutupan tidak memicu pemeriksaan.
2. **Diulang setiap kali** salah satu dari lima isian itu berubah, dengan jeda 400 ms sejak ketikan terakhir. Jawaban dari permintaan lama diabaikan.
3. **Sekali lagi saat Simpan ditekan.** Hasil ini yang menentukan, karena reservasi baru bisa masuk sesudah pemeriksaan di form.

## Aturan
- Venue yang ikut tertutup ditentukan dari area: Ballroom A = {A}, Ballroom B = {B}, Grand Ballroom dan Seluruh Ballroom = {A, B}. Venue lain hanya memakai areanya sendiri.
- Berbenturan jika area beririsan, `reservasi.mulai < tutup.selesai`, dan `reservasi.selesai > tutup.mulai`.
- Reservasi yang dihitung: Tentative, Confirmed, Persiapan, Siap Digunakan, Sedang Digunakan. Cancelled tidak dihitung.
- Jika ada benturan, penutupan ditolak. Reservasi tidak diubah atau dibatalkan otomatis.

## Tampilan
| Kondisi | Isi kotak Dampak penutupan |
|---|---|
| Isian belum lengkap | Menyebut isian yang kurang |
| Waktu selesai tidak sesudah waktu mulai | Meminta waktu diperbaiki |
| Sedang diperiksa | Indikator proses |
| Tidak ada benturan | Keterangan dapat disimpan dan daftar venue yang tertutup |
| Ada benturan | Jumlah dan daftar reservasi yang berbenturan, serta daftar venue yang tertutup |
| Pemeriksaan gagal (belum ada di prototype) | Pesan gagal dan tombol Coba lagi; Simpan tetap diperiksa server |

## Usulan server
- `GET /penutupan/dampak?venue=&mulai=&selesai=&kecuali=` mengembalikan `{ venueTertutup: [], reservasiBentrok: [] }`. Hanya membaca data.
- `POST /penutupan` memeriksa ulang dan menyimpan dalam satu transaksi. Jika berbenturan, balas 409 dengan `reservasiBentrok`.
- Pembuatan reservasi oleh Reservation Officer memakai penguncian area yang sama, supaya penutupan dan reservasi tidak tersimpan bersamaan pada slot yang sama.
- Simpan waktu dengan zona waktu Asia/Jakarta.

## Yang perlu diputuskan tim
- Apakah dua periode penutupan untuk venue yang sama boleh tumpang tindih. SRS tidak menyebutkannya dan prototype masih mengizinkan.
