/* RO05: monitoring memakai reservasi yang sudah dikonfirmasi dari Daftar Reservasi */
const progres = r => { const c = r.ck || []; return c.length ? `${c.filter(x => x[1] == S).length}/${c.length}` : 'Belum dimulai'; };
function tampilMon() {
    const a = R.filter(r => ['Confirmed', 'Persiapan', 'Siap Digunakan'].includes(r.st)).sort((x, y) => (x.d + x.a).localeCompare(y.d + y.a));
    pg(2, `<h1>Monitoring Persiapan Venue</h1><div class="box scroll"><table><thead><tr><th>NAMA PELANGGAN<th>VENUE<th>TANGGAL & WAKTU<th>STATUS<th>AKSI</tr></thead><tbody>${a.map(r => `<tr><td>${esc(r.n)}<td>${r.v}<td>${tgl(r.d)} · ${r.a}–${r.b}<td>${chip(r.st)}<td><button class="o" onclick="siap(${r.id})">Lihat Detail →</button></tr>`).join('') || '<tr><td colspan="5">Belum ada reservasi yang dikonfirmasi.</td></tr>'}</tbody></table></div>`);
}
const tugas = (r, [n, s, c, foto]) => `<div class="box"><div class="f sp"><h3>${n}</h3>${chip('• ' + s, s == S)}</div>${c ? `<span class="m">Catatan</span> ${esc(c)}` : ''}${foto ? `<p class="m">Foto dokumentasi</p><div class="f"><img class="img" src="${ilustrasi(r.v)}" alt="Contoh foto: ${n}">Contoh lampiran dari Operational Staff</div>` : ''}</div>`;
function tampilSiap(id) {
    const r = id == null ? R.find(x => x.st == 'Persiapan') : cariR(id), c = r && r.ck || [], beres = c.filter(x => x[1] == S), sisa = c.filter(x => x[1] != S);
    if (!r || !['Confirmed', 'Persiapan', 'Siap Digunakan'].includes(r.st)) return pg(2, `<p class="m">⌂ Monitoring Venue › Detail Persiapan Venue</p><h1>Detail Persiapan Venue</h1><div class="box">Data persiapan untuk reservasi ini tidak tersedia.</div><button onclick="mon()">Kembali ke Monitoring Venue</button>`);
    pg(2, `<p class="m">⌂ Monitoring Venue › Detail Persiapan Venue</p><div class="f sp">${judul('Detail Persiapan Venue', 'mon()', 'Monitoring Venue')}${chip('• ' + r.st)}</div><div class="box"><div class="g">${info('Nama Pelanggan', esc(r.n))}${info('Venue dan Layout', `${r.v}, ${r.l}`)}${info('Jadwal Penggunaan', `${tgl(r.d)} · ${r.a}–${r.b}`)}</div></div>
<p><b>${c.length ? 'Selesai: ' + progres(r) : 'Persiapan belum dimulai oleh Operational Staff.'}</b></p>${r.st == 'Siap Digunakan' ? '<div class="box" id="st" style="margin-bottom:12px">Semua item sudah selesai. Venue siap digunakan pelanggan.</div>' : ''}${sisa.map(x => tugas(r, x)).join('')}${beres.length ? `<details><summary><b>Progress Selesai (${beres.length})</b></summary>${beres.map(x => tugas(r, x)).join('')}</details>` : ''}`);
    if (r.st == 'Siap Digunakan') $('st').className = 'box good';
}
