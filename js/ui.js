"use strict";
const $ = i => document.getElementById(i), dlg = $('dlg');
const pg = (n, h) => { [0, 1, 2].forEach(i => $('n' + i).className = i == n ? 'on' : ''); $('app').innerHTML = h; scrollTo(0, 0); };
const pop = h => { dlg.innerHTML = h; dlg.showModal(); }, tutup = () => dlg.close();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tgl = d => new Date(d + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
/* pindah halaman */
const buka = u => { location.href = u; };
const param = k => new URLSearchParams(location.search).get(k);
const cari = () => buka('index.html'), daftar = () => buka('daftar-reservasi.html'), mon = () => buka('monitoring.html');
const venue = i => buka('ballroom.html?v=' + i), det = i => buka('reservasi-detail.html?r=' + i), siap = () => buka('monitoring-detail.html');
const isi = (i, l, max, ix) => buka(ix == null ? `venue.html?v=${i}&l=${encodeURIComponent(l)}&max=${max}` : `venue-ubah.html?r=${ix}&v=${i}&l=${encodeURIComponent(l)}&max=${max}`);
