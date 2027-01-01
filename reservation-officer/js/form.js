/* RO02 & RO04 */
let cur;
function tampilForm(i, l, max, ix) {
    const v = V[i], e = ix != null, o = e ? R[ix] : { n: '', k: '', v: v[0], d: '2026-11-13', a: '09:00', b: '12:00', p: Math.min(200, max), f: v[3], c: '', j: 'Seminar', bt: '' };
    cur = { i, l, max, ix };
    pg(e ? 1 : 0, `<p class="m">${e ? '⌂ Daftar Reservasi › Detail Reservasi › Edit Reservasi' : `⌂ Pencarian Venue › Detail Venue (${v[0]}) › Buat Reservasi (${l})`}</p><h1>${e ? 'Edit' : 'Buat'} Reservasi</h1><div class="two" oninput="cek()"><div>
<div class="box"><h3>Data Pelanggan</h3><div class="g">${inp('Nama Pelanggan', 'n', o.n)}${inp('Kontak Pelanggan', 'k', o.k, 'text', 'placeholder="Nomor telepon atau email"')}</div></div>
<div class="box"><h3>Informasi Acara</h3><div class="g">${inp('Jenis Acara', 'j', o.j)}${inp(`Jumlah Peserta (maks. ${max})`, 'p', o.p, 'number')}</div></div>
<div class="box"><h3>Fasilitas dan Kebutuhan Khusus</h3><div class="f">${checks(v[3], o.f)}</div><label>Kebutuhan Khusus<textarea id="c" rows="3" maxlength="999">${esc(o.c)}</textarea></label></div></div>
<div><div class="box"><h3>Informasi Penyewaan</h3><div class="f sp">${info('Venue', v[0])}${info('Layout', l)}</div>${inp('Tanggal Penggunaan', 'd', o.d, 'date')}<div class="g" style="grid-template-columns:repeat(2,minmax(0,1fr))">${inp('Waktu Mulai', 'a', o.a, 'time')}${inp('Waktu Selesai', 'b', o.b, 'time')}</div><div class="box" id="st"></div></div>
<div class="box">${info('Harga Sewa', `${rp(harga)} / 3 jam`)}${inp('Batas Waktu Konfirmasi', 'bt', o.bt, 'datetime-local')}</div><button class="full" id="ok" onclick="simpan()">${e ? 'Simpan Perubahan' : 'Buat Reservasi'}</button></div></div>`);
    cek();
}
const val = () => { const o = {}; ['n', 'k', 'j', 'p', 'c', 'd', 'a', 'b', 'bt'].forEach(x => o[x] = $(x).value); o.p = +o.p; o.v = V[cur.i][0]; o.l = cur.l; o.f = [...document.querySelectorAll('.cb:checked')].map(x => x.value); return o; };
function cek() {
    const o = val(), x = bentrok(o, cur.ix), salah = o.a >= o.b;
    $('st').className = 'box ' + (x || salah ? 'bad' : 'good');
    $('st').innerHTML = salah ? '<b>ⓘ Waktu tidak valid</b><br>Waktu selesai harus setelah waktu mulai.' : x ? '<b>ⓘ Jadwal bentrok</b><br>Jadwal bertabrakan dengan reservasi lain. Pilih tanggal atau waktu lain.' : '<b>✓ Slot tersedia</b><br>Tidak ada reservasi lain yang bentrok pada jadwal ini.';
    $('ok').disabled = x || !o.n.trim() || !o.k.trim() || !o.d || o.a >= o.b || o.p < 1 || o.p > cur.max || !o.bt || o.bt >= o.d + 'T' + o.a;
}
function simpan() {
    const o = val();
    let i = cur.ix;
    if (i != null)
        Object.assign(R[i], o);
    else
        i = R.push({ ...o, st: 'Tentative' }) - 1;
    simpanData();
    pop(cur.ix != null ? `<h3>✓ Perubahan Disimpan</h3><button class="full" onclick="det(${i})">Lihat Detail</button>` : `<h3>✓<br>Reservasi Berhasil Dibuat</h3><b>${o.v} · ${o.l}</b><p class="m">${tgl(o.d)} · ${o.a} – ${o.b}<br>STATUS: TENTATIVE</p><button class="full" onclick="tutup();cari()">Kembali ke Pencarian Venue</button>`);
}
