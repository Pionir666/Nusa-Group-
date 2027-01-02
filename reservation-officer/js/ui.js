"use strict";
const $ = i => document.getElementById(i), dlg = $('dlg');
const pg = (n, h) => { [0, 1, 2].forEach(i => $('n' + i).className = i == n ? 'on' : ''); $('app').innerHTML = h + `<p class="kaki">Prototype Reservation Officer · data demo · hari ini diatur ${tgl(HARI_INI)} · <a href="#" onclick="resetDemo();return false">Reset data demo</a></p>`; scrollTo(0, 0); };
const pop = h => { dlg.innerHTML = h; dlg.showModal(); }, tutup = () => dlg.close();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tgl = d => new Date(d + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const tglJam = x => tgl(x.slice(0, 10)) + ', ' + x.slice(11);
/* pindah halaman */
const buka = u => { location.href = u; };
const param = k => new URLSearchParams(location.search).get(k);
const cari = () => buka('index.html'), daftar = () => buka('daftar-reservasi.html'), mon = () => buka('monitoring.html');
const venue = i => buka('ballroom.html?v=' + i), det = i => buka('reservasi-detail.html?r=' + i), siap = id => buka('monitoring-detail.html?r=' + id);
const isi = (i, l) => buka(`venue.html?v=${i}&l=${encodeURIComponent(l)}`), ubah = id => buka('venue-ubah.html?r=' + id);
