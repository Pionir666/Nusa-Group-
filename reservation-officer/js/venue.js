/* RO01: detail venue dan pilihan layout */
function tampilVenue(i) {
    const v = V[i] || V[0], q = kriteria(), { x, lengkap, kapan } = ketersediaan(v, q);
    pg(0, `<p class="m">⌂ Pencarian Venue › Detail Venue (${v.n})</p>${judul(v.n, 'cari()', 'Pencarian Venue')}${galeri(v)}<p><b>Harga sewa: ${rp(v.harga)}</b></p>
${v.area.some(a => a == 'A' || a == 'B') ? '<p class="m">Grand Ballroom memakai area Ballroom A dan B. Jika Grand Ballroom dipesan, Ballroom A dan B tidak tersedia pada waktu yang sama. Ballroom A dan Ballroom B dapat dipesan bersamaan.</p>' : ''}
${q ? `<div class="box"><div class="f sp"><span>${kapan[0].toUpperCase() + kapan.slice(1)} · ${esc(q.j || 'Acara')} · ${q.p} orang</span>${chip(x ? '⊗ Tidak Tersedia' : '✓ Tersedia')}</div>${x ? `<p class="err">${alasan(x)}</p>` : ''}</div>` : ''}
<div class="g" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${v.L.map(l => {
        const kurang = q && l.max < q.p;
        return `<div class="box"><h3>${l.n}</h3><hr><p><b>Maks. ${l.max} orang</b></p>${info('Fasilitas', badges(l.f))}${info('Ketentuan penggunaan', l.k)}${kurang ? `<p class="err">Kapasitas kurang untuk ${q.p} orang.</p>` : ''}<button class="o full" ${kurang || x && lengkap ? 'disabled' : ''} onclick="isi(${V.indexOf(v)},'${l.n}')">Reservasikan Sementara</button></div>`;
    }).join('')}</div>`);
}
