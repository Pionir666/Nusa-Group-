/* RO01: pencarian venue. Filter kosong sampai diisi; kriteria terakhir diingat selama tab terbuka */
const cocok = (f, need) => f.startsWith(need) || need == 'Proyektor' && f == 'Layar presentasi';
function tampilCari() {
    const q = kriteria() || { d: '', a: '', b: '', j: '', p: '', f: [] };
    pg(0, `<h1>Pencarian Venue</h1><div class="two srch"><div class="box"><div class="f sp"><h3>Filter Pencarian</h3><button class="o" onclick="resetCari()">↻ Reset</button></div>
${inp('Tanggal Acara', 'fd', q.d, 'date')}<div class="g" style="grid-template-columns:repeat(2,minmax(0,1fr))">${inp('Waktu Mulai', 'fa', q.a, 'time')}${inp('Waktu Selesai', 'fb', q.b, 'time')}</div>
${inp('Jenis Acara', 'fj', q.j, 'text', 'placeholder="Ketik jenis acara"')}${inp('Jumlah Peserta', 'fp', q.p, 'number', 'min="1" placeholder="Contoh: 180"')}<b>Kebutuhan Fasilitas</b>${checks(['Sound System', 'Proyektor', 'AC', 'Kursi', 'Meja'], q.f)}<button class="full" onclick="jalankanCari()">⌕ Cari Venue</button></div><div id="hs" aria-live="polite"></div></div>`);
    hasil(kriteria());
}
function resetCari() { sessionStorage.removeItem('nusa.ro.cari'); tampilCari(); }
function jalankanCari() {
    const q = { d: $('fd').value, a: $('fa').value, b: $('fb').value, j: $('fj').value.trim(), p: +$('fp').value, f: [...document.querySelectorAll('.cb:checked')].map(x => x.value) };
    const e = { fp: q.p < 1 && 'Isi jumlah peserta.', fb: q.a && q.b && q.a >= q.b && 'Waktu selesai harus setelah waktu mulai.', fd: q.d && q.d < HARI_INI && 'Tanggal sudah lewat.' };
    if (tampilErr(e, ['fd', 'fa', 'fb', 'fp'])) return;
    tulis(sessionStorage, 'nusa.ro.cari', q);
    hasil(q);
}
/* q null: semua venue tanpa saringan */
function hasil(q) {
    const L = V.map((v, i) => ({ v, i, L: v.L.filter(l => !q || l.max >= q.p && q.f.every(n => l.f.some(f => cocok(f, n)))), ...ketersediaan(v, q) })).filter(o => o.L.length);
    L.sort((a, b) => !!a.x - !!b.x);
    $('hs').innerHTML = `<h3>Hasil Pencarian <span class="m">${L.length} venue</span></h3><p class="m">Ketersediaan ${q && q.d ? 'pada ' : ''}${ketersediaan(V[0], q).kapan}.${ketersediaan(V[0], q).lengkap ? '' : ' Isi tanggal dan waktu untuk mengecek jadwal acara.'}</p>`
        + (L.length ? '' : '<div class="box">Tidak ada venue yang memenuhi jumlah peserta dan fasilitas ini. Kurangi kebutuhan fasilitas atau jumlah peserta.</div>')
        + L.map(({ v, i, L, x }) => `<div class="box venue">${gambar(v)}<div><h3>${v.n}</h3><p class="m">▦ ${L.map(l => `${l.n} | Maks. ${l.max} orang`).join(' &nbsp;·&nbsp; ')}</p><p>Harga sewa <b>${rp(v.harga)}</b></p><div class="m">Fasilitas</div>${badges([...new Set(L.flatMap(l => l.f))])}${x ? `<p class="err">${alasan(x)}</p>` : ''}</div><div>${chip(x ? '⊗ Tidak Tersedia' : '✓ Tersedia')}<button class="o" onclick="venue(${i})">Lihat Detail →</button></div></div>`).join('');
}
