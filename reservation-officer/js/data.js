/* Data venue sesuai tabel karakteristik venue pada SRS.
   area: bagian fisik yang dipakai. Grand Ballroom memakai area A dan B, jadi ketiganya saling memengaruhi.
   L: pilihan layout (nama, kapasitas maksimal, fasilitas, ketentuan). */
const PANGGUNG = 'Kursi berjajar menghadap panggung tanpa meja peserta.', KELAS = 'Meja dan kursi berjajar menghadap panggung.', BUNDAR = 'Peserta duduk mengelilingi meja bundar.', GABUNG = 'Menggunakan Ballroom A dan B sebagai satu ruang tanpa sekat.', TAMAN = 'Penggunaan mengikuti ketentuan cuaca dan keselamatan area terbuka.';
const ballroom = (pg, t, c, b, ket) => [
    { n: 'Theater', max: t, f: [pg, 'Sound System', 'Proyektor', 'Kursi', 'AC'], k: ket || PANGGUNG },
    { n: 'Classroom', max: c, f: [pg, 'Sound System', 'Proyektor', 'Meja', 'Kursi', 'AC'], k: ket || KELAS },
    { n: 'Banquet', max: b, f: [pg, 'Sound System', 'Meja bundar', 'Kursi', 'AC'], k: ket || BUNDAR }];
const RAPAT = ['Meja rapat', 'Kursi', 'Layar presentasi', 'Wi-Fi', 'AC'];
const meeting = (b, u) => [
    { n: 'Boardroom', max: b, f: RAPAT, k: 'Meja disusun sebagai satu meja rapat besar.' },
    { n: 'U-Shape', max: u, f: RAPAT, k: 'Meja disusun membentuk huruf U.' }];
const V = [
    { n: 'Ballroom A', harga: 12000000, area: ['A'], L: ballroom('Panggung', 220, 140, 120) },
    { n: 'Grand Ballroom (A + B)', harga: 20000000, area: ['A', 'B'], L: ballroom('Panggung besar', 400, 250, 220, GABUNG) },
    { n: 'Meeting Room 1', harga: 2500000, area: ['MR1'], L: meeting(24, 20) },
    { n: 'Outdoor Garden', harga: 14000000, area: ['OG'], L: [
        { n: 'Theater', max: 300, f: ['Area panggung', 'Kursi', 'Sound System', 'Sumber listrik', 'Pencahayaan area'], k: 'Kursi berjajar menghadap panggung. ' + TAMAN },
        { n: 'Banquet', max: 200, f: ['Area panggung', 'Meja bundar', 'Kursi', 'Sound System', 'Sumber listrik', 'Pencahayaan area'], k: 'Meja bundar disusun pada area taman. ' + TAMAN }] },
    { n: 'Ballroom B', harga: 10000000, area: ['B'], L: ballroom('Panggung', 180, 110, 100) },
    { n: 'Auditorium', harga: 15000000, area: ['AUD'], L: [{ n: 'Theater (tetap)', max: 350, f: ['Panggung', 'Kursi permanen', 'Sound System', 'Proyektor', 'AC'], k: 'Kursi permanen; layout tidak dapat diubah.' }] },
    { n: 'Meeting Room 2', harga: 4000000, area: ['MR2'], L: meeting(40, 32) }];
const vn = nama => V.find(v => v.n == nama), ly = (v, l) => v.L.find(x => x.n == l) || v.L[0];
const rp = x => 'Rp' + x.toLocaleString('id-ID'), DP_MIN = .3;

/* waktu demo: dipakai untuk batas konfirmasi, tanggal pembatalan, dan riwayat */
const SEKARANG = '2027-01-02T09:00', HARI_INI = SEKARANG.slice(0, 10);

/* data awal reservasi. ck: checklist Operational Staff [item, status, catatan, ada foto] */
const S = 'Selesai', K = 'Sedang Dikerjakan', B = 'Belum Dikerjakan';
const dibuat = (d, ...x) => [{ d, t: 'Reservasi dibuat', x: [] }, ...x], dikonf = d => ({ d, t: 'Reservasi dikonfirmasi', x: [['Status', 'Tentative', 'Confirmed']] });
const AWAL = [
    { id: 0, n: 'Andi Pratama', k: '0812-3456-7890', v: 'Ballroom A', l: 'Theater', d: '2027-01-05', a: '09:00', b: '12:00', p: 200, f: vn('Ballroom A').L[0].f, c: 'Tidak ada kebutuhan khusus.', j: 'Seminar', st: 'Tentative', bt: '2027-01-04T09:00', h: dibuat('2026-12-30') },
    { id: 1, n: 'Siti Rahma', k: '0813-2222-3333', v: 'Auditorium', l: 'Theater (tetap)', d: '2027-01-07', a: '13:00', b: '16:00', p: 250, f: vn('Auditorium').L[0].f, c: '', j: 'Seminar', st: 'Tentative', bt: '2027-01-06T09:00', h: dibuat('2026-12-31') },
    { id: 2, n: 'Budi Santoso', k: '0814-4444-5555', v: 'Meeting Room 1', l: 'Boardroom', d: '2027-01-08', a: '09:00', b: '11:00', p: 20, f: RAPAT, c: '', j: 'Rapat', st: 'Confirmed', bt: '2027-01-07T09:00', dp: { tg: '2026-12-29', jml: 1000000, bk: 'bukti-budi.jpg' }, h: dibuat('2026-12-28', dikonf('2026-12-29')) },
    { id: 3, n: 'Rina Kartika', k: '0815-6666-7777', v: 'Ballroom A', l: 'Theater', d: '2027-01-09', a: '13:00', b: '16:00', p: 150, f: ['Sound System', 'Proyektor', 'Kursi', 'AC'], c: '', j: 'Pelatihan', st: 'Confirmed', bt: '2027-01-07T09:00', dp: { tg: '2026-12-30', jml: 4000000, bk: 'bukti-rina.jpg' }, h: dibuat('2026-12-27', dikonf('2026-12-30')) },
    { id: 4, n: 'Andi Pratama', k: '0812-3456-7890', v: 'Grand Ballroom (A + B)', l: 'Theater', d: '2027-01-11', a: '09:00', b: '17:00', p: 350, f: vn('Grand Ballroom (A + B)').L[0].f, c: 'Kursi tambahan untuk panitia.', j: 'Konferensi', st: 'Persiapan', bt: '2026-12-23T09:00', dp: { tg: '2026-12-21', jml: 6000000, bk: 'bukti-andi.jpg' }, h: dibuat('2026-12-19', dikonf('2026-12-21')),
        ck: [['Penataan kursi layout Theater', K, 'Menunggu kursi tambahan dari gudang.', 1], ['Pemeriksaan panggung', K, 'Menunggu pemeriksaan teknisi.'], ['Pembersihan ruangan', B, ''], ['Pembersihan area venue', S, 'Area utama sudah dibersihkan.'], ['Pengecekan AC dan pencahayaan', S, 'Seluruh unit berfungsi normal.'], ['Pemeriksaan sound system', S, 'Perangkat audio sudah diuji.']] },
    { id: 5, n: 'Siti Rahma', k: '0813-2222-3333', v: 'Auditorium', l: 'Theater (tetap)', d: '2027-01-13', a: '13:00', b: '18:00', p: 300, f: vn('Auditorium').L[0].f, c: '', j: 'Wisuda', st: 'Persiapan', bt: '2026-12-24T09:00', dp: { tg: '2026-12-22', jml: 5000000, bk: 'bukti-siti.jpg' }, h: dibuat('2026-12-20', dikonf('2026-12-22')),
        ck: [['Pemeriksaan proyektor', K, 'Lampu proyektor sedang diganti.'], ['Pemasangan papan penunjuk arah', B, ''], ['Pembersihan area kursi', S, 'Semua baris sudah dibersihkan.'], ['Pemeriksaan sound system', S, ''], ['Pengecekan AC', S, 'Suhu stabil.']] },
    { id: 6, n: 'Dina Maharani', k: '0816-8888-9999', v: 'Outdoor Garden', l: 'Banquet', d: '2027-01-17', a: '10:00', b: '16:00', p: 180, f: vn('Outdoor Garden').L[1].f, c: 'Area teduh untuk tamu lansia.', j: 'Resepsi', st: 'Siap Digunakan', bt: '2026-12-18T09:00', dp: { tg: '2026-12-15', jml: 7000000, bk: 'bukti-dina.jpg' }, h: dibuat('2026-12-13', dikonf('2026-12-15')),
        ck: [['Penataan meja bundar', S, '18 meja terpasang.', 1], ['Pemasangan tenda area teduh', S, 'Dekat pintu masuk taman.'], ['Pemeriksaan sumber listrik', S, ''], ['Pemeriksaan pencahayaan area', S, ''], ['Pembersihan taman', S, '']] }];

/* penyimpanan: localStorage supaya data bertahan saat pindah halaman */
const KUNCI = 'nusa.ro.reservasi.v3', KUNCI_LEWAT = 'nusa.ro.lewat.v3';
const baca = (st, k, d) => { try { return JSON.parse(st.getItem(k)) || d; } catch (e) { return d; } };
const tulis = (st, k, v) => { try { st.setItem(k, JSON.stringify(v)); } catch (e) {} };
let R = baca(localStorage, KUNCI, AWAL), LEWAT = baca(localStorage, KUNCI_LEWAT, []);
const simpanData = () => { tulis(localStorage, KUNCI, R); tulis(localStorage, KUNCI_LEWAT, LEWAT); };
const cariR = id => R.find(r => r.id === id);
const idBaru = () => Math.max(-1, ...R.map(r => r.id), ...LEWAT.map(r => r.id)) + 1;
const resetDemo = () => { localStorage.removeItem(KUNCI); localStorage.removeItem(KUNCI_LEWAT); sessionStorage.removeItem('nusa.ro.cari'); cari(); };

/* RO02: reservasi Tentative yang melewati batas konfirmasi dihapus otomatis dan slotnya kembali kosong */
const lewatBatas = r => r.st == 'Tentative' && r.bt < SEKARANG;
if (R.some(lewatBatas)) { LEWAT = LEWAT.concat(R.filter(lewatBatas)); R = R.filter(r => !lewatBatas(r)); simpanData(); }

/* reservasi lain yang memakai area sama pada waktu berbenturan (undefined bila slot kosong) */
const bentrok = (o, id) => R.find(r => r.id !== id && r.st != 'Cancelled' && r.d == o.d && o.a < r.b && o.b > r.a && vn(r.v).area.some(x => vn(o.v).area.includes(x)));
/* status Tersedia/Tidak Tersedia untuk pencarian dan detail venue. Tanpa tanggal: hari ini; tanpa waktu: seharian */
function ketersediaan(v, q) {
    const d = q && q.d || HARI_INI, jam = q && q.a && q.b, x = bentrok({ v: v.n, d, a: jam ? q.a : '00:00', b: jam ? q.b : '24:00' });
    return { x, lengkap: !!(q && q.d && jam), kapan: `${q && q.d ? '' : 'hari ini, '}${tgl(d)}${jam ? `, ${q.a}–${q.b}` : ''}` };
}
/* RO04: hanya boleh diubah atau dibatalkan sebelum tahap Persiapan */
const bisaDiubah = r => r.st == 'Tentative' || r.st == 'Confirmed';
const catat = (r, t, x = []) => (r.h = r.h || []).push({ d: HARI_INI, t, x });
/* kriteria pencarian terakhir, dibawa ke detail venue dan form reservasi */
const kriteria = () => baca(sessionStorage, 'nusa.ro.cari', null);
