/* RO02 (buat) dan RO04 (ubah). cur.r berisi reservasi yang diubah, null saat membuat baru */
let cur, dicoba = false, awalIsi;
const LABEL = { v: 'Venue', l: 'Layout', d: 'Tanggal', a: 'Waktu mulai', b: 'Waktu selesai', p: 'Jumlah peserta', f: 'Fasilitas', c: 'Kebutuhan khusus', bt: 'Batas konfirmasi', harga: 'Harga sewa' };
const teks = (k, r) => k == 'f' ? r.f.join(', ') : k == 'd' ? tgl(r.d) : k == 'bt' ? tglJam(r.bt) : k == 'harga' ? rp(vn(r.v).harga) : r[k] || '-';
const pilih = (label, id, a, x) => `<label>${label}<select id="${id}">${a.map(n => `<option ${n == x ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;

function tampilForm(i, l) {
    const v = V[i] || V[0], q = kriteria() || {}, L = ly(v, l);
    cur = { r: null, v: v.n, l: L.n };
    gambarForm({ n: '', k: '', j: q.j || '', p: q.p || '', d: q.d || '', a: q.a || '', b: q.b || '', f: L.f, c: '', bt: '' });
}
function tampilEdit(id) {
    const r = cariR(id);
    if (!r || !bisaDiubah(r)) return tolak(r);
    cur = { r, v: r.v, l: r.l };
    gambarForm(r);
}
function gambarForm(o) {
    const e = cur.r, v = vn(cur.v), L = ly(v, cur.l);
    pg(e ? 1 : 0, `<p class="m">${e ? '⌂ Daftar Reservasi › Detail Reservasi › Edit Reservasi' : `⌂ Pencarian Venue › Detail Venue (${v.n}) › Buat Reservasi (${L.n})`}</p>${e ? judul('Edit Reservasi', `keluar(()=>det(${e.id}))`, 'Detail Reservasi') : judul('Buat Reservasi', `keluar(()=>venue(${V.indexOf(v)}))`, 'Detail Venue')}<div id="ring" role="alert"></div><div class="two" oninput="cek()"><div>
<div class="box"><h3>Data Pelanggan</h3>${e ? `<div class="g">${info('Nama Pelanggan', esc(o.n))}${info('Kontak Pelanggan', esc(o.k))}${info('Jenis Acara', esc(o.j))}</div><p class="m">Data pelanggan dan jenis acara tidak dapat diubah.</p>` : `<div class="g">${inp('Nama Pelanggan', 'n', o.n)}${inp('Kontak Pelanggan', 'k', o.k, 'text', 'placeholder="Nomor telepon atau email"')}</div>`}</div>
<div class="box"><h3>Informasi Acara</h3><div class="g">${e ? '' : inp('Jenis Acara', 'j', o.j, 'text', 'placeholder="Ketik jenis acara"')}${inp('Jumlah Peserta <span id="mx"></span>', 'p', o.p, 'number', 'min="1"')}</div></div>
<div class="box"><h3>Fasilitas dan Kebutuhan Khusus</h3><div id="fs"></div><label>Kebutuhan Khusus<textarea id="c" rows="3" maxlength="999">${esc(o.c)}</textarea></label></div></div>
<div><div class="box"><h3>Informasi Penyewaan</h3>${e ? `<div onchange="gantiVenue(event)">${pilih('Venue', 'v', V.map(x => x.n), v.n)}${pilih('Layout', 'l', v.L.map(x => x.n), L.n)}</div>` : `<div class="f sp">${info('Venue', v.n)}${info('Layout', L.n)}</div>`}${inp('Tanggal Penggunaan', 'd', o.d, 'date')}<div class="g" style="grid-template-columns:repeat(2,minmax(0,1fr))">${inp('Waktu Mulai', 'a', o.a, 'time')}${inp('Waktu Selesai', 'b', o.b, 'time')}</div><div class="box" id="st"></div></div>
<div class="box"><h3>Rincian Harga</h3><div id="hg"></div>${e && e.st != 'Tentative' ? '' : inp('Batas Waktu Konfirmasi', 'bt', o.bt, 'datetime-local') + '<small class="m">Reservasi dihapus otomatis bila belum dikonfirmasi sampai batas ini.</small>'}</div><button class="full" id="ok" onclick="simpan()">${e ? 'Simpan Perubahan' : 'Buat Reservasi'}</button></div></div>`);
    $('fs').innerHTML = checks(L.f, o.f);
    cek();
    awalIsi = JSON.stringify(val());
}
/* tombol kembali: isian yang belum disimpan tidak hilang tanpa konfirmasi */
function keluar(pergi) {
    if (JSON.stringify(val()) == awalIsi) return pergi();
    pop('<div style="text-align:left"><h3>Tinggalkan halaman ini?</h3><p>Isian yang belum disimpan akan hilang.</p><div class="f end"><button class="o" onclick="tutup()">Lanjut mengisi</button><button id="pg">Ya, tinggalkan</button></div></div>');
    $('pg').onclick = pergi;
}
/* fasilitas yang masih tersedia di layout baru tetap tercentang */
function gantiVenue(ev) {
    cur.v = $('v').value;
    if (ev.target.id == 'v') $('l').innerHTML = vn(cur.v).L.map(x => `<option>${x.n}</option>`).join('');
    cur.l = $('l').value;
    const pakai = [...document.querySelectorAll('.cb:checked')].map(x => x.value), L = ly(vn(cur.v), cur.l);
    $('fs').innerHTML = checks(L.f, L.f.filter(f => pakai.some(p => p.split(' ')[0] == f.split(' ')[0])));
    cek();
}
function val() {
    const o = { ...(cur.r || {}) };
    ['n', 'k', 'j', 'p', 'c', 'd', 'a', 'b', 'bt'].forEach(x => { if ($(x)) o[x] = $(x).value.trim(); });
    return { ...o, p: +o.p, v: cur.v, l: cur.l, f: [...document.querySelectorAll('.cb:checked')].map(x => x.value) };
}
function periksa(o) {
    const max = ly(vn(o.v), o.l).max, x = o.d && o.a && o.b && o.a < o.b && bentrok(o, cur.r ? cur.r.id : -1);
    return { n: !o.n && 'Nama pelanggan belum diisi.', k: !o.k && 'Kontak pelanggan belum diisi.', j: !o.j && 'Jenis acara belum diisi.',
        p: o.p < 1 ? 'Jumlah peserta belum diisi.' : o.p > max && `Melebihi kapasitas ${o.l}, maksimal ${max} orang.`,
        d: !o.d ? 'Tanggal belum diisi.' : o.d < HARI_INI ? 'Tanggal sudah lewat.' : x && alasan(x),
        a: !o.a && 'Waktu mulai belum diisi.', b: !o.b ? 'Waktu selesai belum diisi.' : o.a && o.a >= o.b && 'Waktu selesai harus setelah waktu mulai.',
        bt: $('bt') && (!o.bt ? 'Tentukan batas waktu konfirmasi.' : o.bt <= SEKARANG ? `Harus setelah waktu sekarang (${tglJam(SEKARANG)}).` : o.d && o.a && o.bt >= o.d + 'T' + o.a && 'Harus sebelum acara dimulai.') };
}
function cek() {
    const o = val(), v = vn(o.v), isi = o.d && o.a && o.b, salah = isi && o.a >= o.b, x = isi && !salah && bentrok(o, cur.r ? cur.r.id : -1);
    $('mx').textContent = `(maks. ${ly(v, o.l).max})`;
    $('st').className = 'box ' + (!isi ? '' : x || salah ? 'bad' : 'good');
    $('st').innerHTML = !isi ? 'Isi tanggal dan waktu untuk memeriksa ketersediaan.' : salah ? '<b>ⓘ Waktu tidak valid</b><br>Waktu selesai harus setelah waktu mulai.' : x ? `<b>ⓘ Jadwal bentrok</b><br>${alasan(x)} Pilih tanggal atau waktu lain.` : '<b>✓ Slot tersedia</b><br>Tidak ada reservasi lain yang bentrok pada jadwal ini.';
    const lama = cur.r && vn(cur.r.v).harga, dp = cur.r && cur.r.dp;
    $('hg').innerHTML = `<div class="g" style="grid-template-columns:repeat(2,minmax(0,1fr))">${info('Venue dan layout', `${v.n}, ${o.l}`)}${info('Durasi', isi && !salah ? durasi(o) : '-')}${info('Harga Sewa', rp(v.harga))}${info('DP Minimal 30%', rp(v.harga * DP_MIN))}</div>${lama && lama != v.harga ? `<p class="m">Harga sebelumnya ${rp(lama)}.</p>` : ''}${dp ? `<p class="m">DP yang sudah diterima tetap tercatat: <b>${rp(dp.jml)}</b>.</p>` : ''}`;
    if (dicoba) tampilErr(periksa(o), Object.keys(LABEL).concat('n', 'k', 'j'), false);
}
function simpan() {
    dicoba = true;
    const o = val(), e = cur.r;
    if (tampilErr(periksa(o), Object.keys(LABEL).concat('n', 'k', 'j'))) return;
    if (!e) {
        const r = { ...o, id: idBaru(), st: 'Tentative' };
        catat(r, 'Reservasi dibuat');
        R.push(r);
        simpanData();
        return pop(`<h3>✓<br>Reservasi Berhasil Dibuat</h3><b>${r.v} · ${r.l}</b><p class="m">${tgl(r.d)} · ${r.a} – ${r.b}<br>STATUS: TENTATIVE<br>Batas konfirmasi: ${tglJam(r.bt)}</p><button class="full" onclick="det(${r.id})">Lihat Detail Reservasi</button><br><br><button class="o full" onclick="tutup();cari()">Kembali ke Pencarian Venue</button>`);
    }
    const x = Object.keys(LABEL).filter(k => teks(k, e) != teks(k, o)).map(k => [LABEL[k], teks(k, e), teks(k, o)]);
    if (!x.length) { $('ring').innerHTML = '<div class="box">Belum ada data yang diubah.</div>'; return; }
    Object.assign(e, o);
    catat(e, 'Reservasi diubah', x);
    simpanData();
    pop(`<h3>✓ Perubahan Disimpan</h3><button class="full" onclick="det(${e.id})">Lihat Detail</button>`);
}
