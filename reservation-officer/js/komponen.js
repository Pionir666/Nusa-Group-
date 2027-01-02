/* Komponen reusable: chip, info, inp, checks */
const chip = (s, d) => `<span class="chip ${d ? 'dk' : ''} ${/Tidak Tersedia|CANCELLED|Cancelled/.test(s) ? 'red' : /TENTATIVE|Tentative|PERSIAPAN|Persiapan|Sedang/.test(s) ? 'yel' : /Belum/.test(s) ? 'gry' : ''}">${s}</span>`, info = (k, v) => `<p><span class="m">${k}</span><br><b>${v}</b></p>`;
const inp = (l, id, v, t = 'text', x = '') => `<label>${l}<input id="${id}" type="${t}" value="${esc(v)}" ${x}></label>`;
/* ikon fasilitas, dicocokkan dari kata di nama fasilitas; fasilitas lain memakai tanda centang */
const IKON = [
    [/panggung/i, '<path d="M3 5h18M5 5v9M19 5v9M3 14h18v4H3zM12 5v2"/>'],
    [/sound/i, '<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M12 7v.01"/>'],
    [/proyektor/i, '<rect x="2" y="8" width="20" height="9" rx="2"/><circle cx="15.5" cy="12.5" r="2.5"/><path d="M6 12h3M6 17v2M18 17v2"/>'],
    [/layar/i, '<path d="M3 4h18M5 4v11h14V4M12 15v5M8 20h8"/>'],
    [/kursi/i, '<path d="M7 3v18M7 12h10v9M7 4h1"/>'],
    [/meja/i, '<path d="M3 8h18M5 8v11M19 8v11M5 12h14"/>'],
    [/^ac$/i, '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>'],
    [/wi-?fi/i, '<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.01"/>'],
    [/listrik/i, '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'],
    [/cahaya/i, '<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v3h-7z"/>']];
const ikon = f => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${(IKON.find(x => x[0].test(f)) || [0, '<path d="M5 12l5 5 9-10"/>'])[1]}</svg>`;
/* badge fasilitas berikon, dipakai di semua halaman Reservation Officer */
const badges = a => a.length ? `<span class="badges">${a.map(f => `<span class="chip">${ikon(f)}${esc(f)}</span>`).join(' ')}</span>` : '-';
/* daftar centang fasilitas: satu fasilitas per baris, dari atas ke bawah */
const checks = (a, on) => `<div class="fl">${a.map(f => `<label><input type="checkbox" class="cb" value="${f}" ${on.includes(f) ? 'checked' : ''}>${ikon(f)}${f}</label>`).join('')}</div>`;
/* judul halaman dengan tombol kembali */
const judul = (t, aksi, ke) => `<h1 class="jd"><button class="o" onclick="${aksi}" aria-label="Kembali ke ${ke}" title="Kembali ke ${ke}">←</button> ${t}</h1>`;

/* pesan error per isian. e: { idIsian: pesan atau false }; mengembalikan true bila ada yang salah */
function tampilErr(e, ids, fokus = true) {
    ids.forEach(id => { const el = $(id); if (!el) return; const l = el.closest('label'); l.querySelector('.err')?.remove(); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
        if (e[id]) { l.insertAdjacentHTML('beforeend', `<small class="err" id="e-${id}">${esc(e[id])}</small>`); el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'e-' + id); } });
    const a = ids.filter(id => $(id) && e[id]);
    if ($('ring')) $('ring').innerHTML = a.length ? `<div class="box err">${a.length} isian perlu diperbaiki. Lihat keterangan di bawah isian.</div>` : '';
    if (fokus && a.length) [...document.querySelectorAll('[aria-invalid]')][0].focus();
    return a.length > 0;
}
/* keterangan bentrok tanpa membuka data pelanggan lain */
const alasan = r => `${r.v} sudah dipesan pada ${tgl(r.d)}, ${r.a}–${r.b} (${r.st}).`;
const durasi = o => { const m = x => x.slice(0, 2) * 60 + +x.slice(3), t = m(o.b) - m(o.a); return (t >= 60 ? Math.floor(t / 60) + ' jam ' : '') + (t % 60 ? t % 60 + ' menit' : ''); };
/* halaman ubah dibuka untuk reservasi yang sudah tidak boleh diubah */
const tolak = r => pg(1, `<p class="m">⌂ Daftar Reservasi › Edit Reservasi</p><h1>Edit Reservasi</h1><div class="box">${!r ? 'Reservasi tidak ditemukan.' : r.st == 'Cancelled' ? 'Reservasi sudah dibatalkan, jadi tidak dapat diubah.' : 'Persiapan venue sudah dimulai, jadi reservasi tidak dapat diubah.'}</div><button onclick="daftar()">Kembali ke Daftar Reservasi</button>`);
