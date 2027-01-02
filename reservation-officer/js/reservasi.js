/* RO03: daftar, detail, dan konfirmasi reservasi. RO04: pembatalan dan riwayat */
function tampilDaftar() {
    pg(1, `<h1>Daftar Reservasi</h1>${LEWAT.length ? `<div class="box">Dihapus otomatis karena melewati batas konfirmasi: ${LEWAT.map(r => `<b>${esc(r.n)}</b> (${r.v}, ${tgl(r.d)})`).join('; ')}. Slotnya kembali tersedia.</div>` : ''}<input style="max-width:380px" aria-label="Cari reservasi" placeholder="⌕ Cari nama pelanggan, venue, atau layout" oninput="baris(this.value)"><br><br><div class="box scroll"><table><thead><tr><th>Pelanggan<th>Venue<th>Layout<th>Tanggal<th>Waktu<th>Status<th>Aksi</tr></thead><tbody id="tb"></tbody></table></div>`);
    baris('');
}
function baris(s) {
    const a = R.filter(r => (r.n + r.v + r.l).toLowerCase().includes(s.trim().toLowerCase()));
    $('tb').innerHTML = a.map(r => `<tr><td><b>${esc(r.n)}</b><td>${r.v}<td>${r.l}<td>${tgl(r.d)}<td>${r.a}–${r.b}<td>${chip('• ' + r.st)}<td><button class="o" onclick="det(${r.id})">Lihat Detail →</button></tr>`).join('') || '<tr><td colspan="7">Tidak ada reservasi yang cocok.</td></tr>';
}
const riwayat = r => `<div class="box"><h3>Riwayat Reservasi</h3><div class="scroll"><table><thead><tr><th>Tanggal<th>Kejadian<th>Data<th>Sebelum<th>Sesudah</tr></thead><tbody>${[...(r.h || [])].reverse().map(h => (h.x.length ? h.x : [['-', '-', '-']]).map((x, i) => `<tr><td>${i ? '' : tgl(h.d)}<td>${i ? '' : h.t}<td>${x[0]}<td>${esc(x[1])}<td>${esc(x[2])}</tr>`).join('')).join('')}</tbody></table></div></div>`;
function tampilDet(id) {
    const r = cariR(id);
    if (!r) {
        const l = LEWAT.find(x => x.id === id);
        return pg(1, `<p class="m">⌂ Daftar Reservasi › Detail Reservasi</p><h1>Detail Reservasi</h1><div class="box">${l ? `<b>Reservasi ${esc(l.n)} tidak dapat dikonfirmasi.</b><br>Batas waktu konfirmasi ${tglJam(l.bt)} telah lewat, jadi reservasi dihapus otomatis dan slotnya kembali tersedia.` : 'Reservasi tidak ditemukan.'}</div><button onclick="daftar()">Kembali ke Daftar Reservasi</button>`);
    }
    const v = vn(r.v), fas = badges(r.f), cat = esc(r.c) || 'Tidak ada kebutuhan khusus.', t = r.st == 'Tentative', batalan = r.st == 'Cancelled';
    const pelanggan = `${info('Nama Pelanggan', esc(r.n))}${info('Kontak Pelanggan', esc(r.k))}`;
    pg(1, `<p class="m">⌂ Daftar Reservasi › Detail Reservasi</p><div class="f sp">${judul('Detail Reservasi', 'daftar()', 'Daftar Reservasi')}${bisaDiubah(r) ? `<div class="f"><button onclick="ubah(${r.id})">Edit Reservasi</button><button class="o" onclick="batal(${r.id})">Batalkan Reservasi</button></div>` : ''}</div><div class="g"><div class="box">${info('Venue', r.v)}</div><div class="box">${info('Layout', r.l + '<br><small>Maks. ' + ly(v, r.l).max + ' orang</small>')}</div><div class="box">${info('Jadwal Penggunaan', tgl(r.d) + '<br><small>' + r.a + ' – ' + r.b + '</small>')}</div><div class="box">${info('Status', chip('• ' + r.st.toUpperCase()) + (t ? `<br><small>Batas konfirmasi ${tglJam(r.bt)}</small>` : ''))}</div></div>
${batalan ? `<div class="box">${info('Alasan Pembatalan', esc(r.al))}${info('Tanggal Pembatalan', tgl(r.tb))}</div>` : bisaDiubah(r) ? '' : `<div class="box">Persiapan venue sudah dimulai, jadi reservasi tidak dapat diubah atau dibatalkan. <button class="o" onclick="siap(${r.id})">Lihat Persiapan</button></div>`}
${t || batalan ? `<h3>Informasi Pelanggan</h3><div class="g">${pelanggan}</div><h3>Informasi Acara</h3><div class="g">${info('Jenis Acara', esc(r.j))}${info('Jumlah Peserta', r.p + ' orang')}</div><details class="box" open><summary><b>Fasilitas dan Catatan Khusus</b></summary><div class="g">${info('Fasilitas yang Diperlukan', fas)}${info('Catatan Kebutuhan Khusus', cat)}</div></details>`
        : `<div class="box"><h3>Event Brief</h3><hr><div class="two" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))"><div><h3>Informasi Pelanggan</h3>${pelanggan}${info('Fasilitas yang Diperlukan', fas)}${info('Catatan Kebutuhan Khusus', cat)}</div><div><h3>Informasi Acara dan Penyewaan</h3><div class="g">${info('Jenis Acara', esc(r.j))}${info('Jumlah Peserta', r.p + ' orang')}${info('Venue', r.v)}${info('Layout', r.l)}</div>${info('Tanggal dan Waktu Penggunaan', tgl(r.d) + ' · ' + r.a + ' – ' + r.b)}</div></div></div>`}
${t ? `<div class="g" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))"><div oninput="cekdp(${r.id})"><h3>Informasi Pembayaran DP</h3><div class="g">${inp('Tanggal Pembayaran', 'tg', '', 'date')}${inp('Jumlah DP (Rp)', 'dp', '', 'number', 'min="0" placeholder="Masukkan jumlah DP"')}</div><label>Bukti Pembayaran (JPG, PNG, atau PDF)<input type="file" id="bk" accept=".jpg,.jpeg,.png,.pdf"></label></div><div><h3>Persyaratan Konfirmasi</h3><div class="g">${info('Harga Sewa', rp(v.harga))}${info('DP Minimal 30%', rp(v.harga * DP_MIN))}${info('Batas Waktu Konfirmasi', tglJam(r.bt))}</div><ul id="sy" class="syarat" aria-live="polite"></ul><div class="f end"><button id="kf" disabled onclick="konfirm(${r.id})">Konfirmasi Reservasi</button></div></div></div><br>`
        : r.dp ? `<div class="box"><h3>Pembayaran</h3><div class="g">${info('Harga Sewa', rp(v.harga))}${info('DP Diterima', rp(r.dp.jml))}${info('Tanggal Pembayaran', tgl(r.dp.tg))}${info('Bukti Pembayaran', esc(r.dp.bk))}</div></div>` : ''}
${riwayat(r)}`);
    if (t) cekdp(id);
}
/* syarat konfirmasi RO03: pembayaran, bukti, batas waktu, dan slot diperiksa bersama */
function syarat(r) {
    const berkas = $('bk').files[0], min = vn(r.v).harga * DP_MIN, x = bentrok(r, r.id);
    return [[$('tg').value, 'Tanggal pembayaran diisi'], [+$('dp').value >= min, `Jumlah DP minimal ${rp(min)}`], [berkas && /\.(jpe?g|png|pdf)$/i.test(berkas.name), 'Bukti pembayaran diunggah (JPG, PNG, atau PDF)'], [r.bt >= SEKARANG, r.bt >= SEKARANG ? 'Batas waktu konfirmasi belum lewat' : 'Batas waktu konfirmasi telah lewat'], [!x, x ? `Slot tidak lagi tersedia. ${alasan(x)}` : 'Slot masih tersedia']];
}
function cekdp(id) {
    const s = syarat(cariR(id));
    $('sy').innerHTML = s.map(([ok, t]) => `<li class="${ok ? 'ya' : ''}">${ok ? '✓' : '○'} ${t}</li>`).join('');
    $('kf').disabled = !s.every(x => x[0]);
}
function konfirm(id) {
    const r = cariR(id);
    if (!syarat(r).every(x => x[0])) return cekdp(id);
    r.dp = { tg: $('tg').value, jml: +$('dp').value, bk: $('bk').files[0].name };
    r.st = 'Confirmed';
    catat(r, 'Reservasi dikonfirmasi', [['Status', 'Tentative', 'Confirmed'], ['DP diterima', '-', rp(r.dp.jml)]]);
    simpanData(); tampilDet(id);
    pop(`<h3>✓<br>Reservasi Berhasil Dikonfirmasi</h3><p class="m">Event Brief dibuat dan reservasi masuk ke Monitoring Venue.</p><button class="full" onclick="tutup()">Lihat Detail Confirmed</button>`);
}
function batal(id) { pop(`<div style="text-align:left"><h3>Batalkan Reservasi?</h3>${chip('• ' + cariR(id).st.toUpperCase())}<label>Alasan Pembatalan<textarea id="al" rows="3" maxlength="999" placeholder="Tuliskan alasan pembatalan..." oninput="$('ya').disabled=!this.value.trim()"></textarea></label>${info('Tanggal Pembatalan', tgl(HARI_INI))}<div class="f end"><button class="o" onclick="tutup()">Tidak</button><button id="ya" disabled onclick="hapus(${id})">Ya, Batalkan</button></div></div>`); }
function hapus(id) {
    const r = cariR(id);
    if (!bisaDiubah(r)) return tutup();
    const al = $('al').value.trim();
    catat(r, 'Reservasi dibatalkan', [['Status', r.st, 'Cancelled'], ['Alasan', '-', al]]);
    Object.assign(r, { st: 'Cancelled', al, tb: HARI_INI });
    simpanData(); tutup(); tampilDet(id);
}
