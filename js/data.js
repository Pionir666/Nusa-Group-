const A = 'Panggung,Sound System,Proyektor,Kursi,AC'.split(','), M = 'Meja rapat,Kursi,Layar presentasi,Wi-Fi,AC'.split(',');
const V = [['Ballroom A', 'Theater', 220, A, 1], ['Grand Ballroom (A + B)', 'Theater', 400, ['Panggung besar', ...A.slice(1)], 0], ['Meeting Room 1', 'Boardroom', 24, M, 1], ['Outdoor Garden', 'Theater', 300, ['Area panggung', 'Kursi', 'Sound System', 'Sumber listrik', 'Pencahayaan area'], 1], ['Ballroom B', 'Theater', 180, A, 1], ['Auditorium', 'Theater (tetap)', 350, ['Panggung', 'Kursi permanen', 'Sound System', 'Proyektor', 'AC'], 1], ['Meeting Room 2', 'Boardroom', 40, M, 0]];
const AWAL = [{ n: 'Andi Pratama', k: '0812-3456-7890', v: 'Ballroom A', l: 'Theater', d: '2026-11-12', a: '09:00', b: '12:00', p: 200, f: A, c: 'Tidak ada kebutuhan khusus.', j: 'Seminar', st: 'Tentative', bt: '2026-11-11T09:00' },
    { n: 'Siti Rahma', k: '0813-2222-3333', v: 'Auditorium', l: 'Theater', d: '2026-11-14', a: '13:00', b: '16:00', p: 250, f: A, c: '', j: 'Seminar', st: 'Tentative', bt: '2026-11-13T09:00' },
    { n: 'Budi Santoso', k: '0814-4444-5555', v: 'Meeting Room 1', l: 'Boardroom', d: '2026-11-15', a: '09:00', b: '11:00', p: 20, f: M, c: '', j: 'Rapat', st: 'Confirmed', bt: '2026-11-14T09:00' }];
const harga = 12000000, rp = x => 'Rp' + x.toLocaleString('id-ID');
const bentrok = (o, me) => R.some((r, i) => i !== me && r.st != 'Cancelled' && r.v == o.v && r.d == o.d && o.a < r.b && o.b > r.a);

/* data reservasi disimpan di browser supaya tidak hilang saat pindah halaman */
let R;
try { R = JSON.parse(localStorage.getItem('reservasi')); } catch (e) {}
R = R || AWAL;
const simpanData = () => { try { localStorage.setItem('reservasi', JSON.stringify(R)); } catch (e) {} };
