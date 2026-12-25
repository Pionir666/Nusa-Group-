/* ilustrasi venue */
const rc = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${f}"/>`;
const kursi = (y0, n) => [0, 1, 2].map(r => Array.from({ length: n }, (_, k) => rc(14 + k * (92 / n) - r, y0 + r * 9, 7 + r * .5, 6, '#1f6b4d')).join('')).join('');
/* foto venue (Wikimedia Commons). Ganti nama file di sini bila perlu */
const FOTO = { 'Ballroom A': 'Parkhotel Schoenbrunn Ballsaal DSC 5115w.jpg',
    'Grand Ballroom (A + B)': 'Weimar, Stadtschloss, 2019-09 CN-13.jpg',
    'Meeting Room 1': 'Elegant boardroom (Unsplash).jpg',
    'Outdoor Garden': 'Formal garden and house Harlow Museum & Walled Gardens, Essex 02.jpg',
    'Ballroom B': 'Catherine Palace ballroom.jpg',
    'Auditorium': 'Chicago Auditorium Building, interior from balcony.jpg',
    'Meeting Room 2': 'ING Group board room.jpg' };
function gambar(v) {
    const nm = v[0];
    let d;
    if (nm == 'Outdoor Garden')
        d = rc(0, 0, 120, 80, '#bfe3f2') + rc(0, 50, 120, 30, '#7bb865') + '<circle cx="98" cy="16" r="8" fill="#f2c14e"/>' + [18, 102].map(x => rc(x - 2, 38, 4, 18, '#7a5230') + `<circle cx="${x}" cy="34" r="13" fill="#2f7d4a"/>`).join('') + '<path d="M38 48L60 30L82 48Z" fill="#fff"/>' + rc(42, 48, 3, 14, '#8a8f94') + rc(75, 48, 3, 14, '#8a8f94') + rc(48, 58, 24, 6, '#c9973f');
    else if (v[1] == 'Boardroom')
        d = rc(0, 0, 120, 80, '#eef2ef') + rc(36, 8, 48, 22, '#003d28') + rc(40, 12, 40, 14, '#8fd0b0') + rc(28, 44, 64, 20, '#a9744f') + [32, 47, 62, 77].map(x => rc(x, 35, 11, 8, '#374151') + rc(x, 66, 11, 8, '#374151')).join('');
    else if (nm == 'Auditorium')
        d = rc(0, 0, 120, 80, '#2a2230') + rc(20, 10, 80, 22, '#f4e3b2') + rc(8, 4, 14, 34, '#9b2f3a') + rc(98, 4, 14, 34, '#9b2f3a') + kursi(46, 8).replaceAll('#1f6b4d', '#c2414b');
    else
        d = rc(0, 0, 120, 80, '#f3ead9') + rc(0, 44, 120, 36, '#d9c6a3') + rc(28, 20, 64, 22, '#003d28') + rc(36, 23, 48, 13, '#e6f2ec') + [24, 60, 96].map(x => `<circle cx="${x}" cy="8" r="4" fill="#f2c14e"/>`).join('') + kursi(48, nm.startsWith('Grand') ? 9 : 6);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice">${d}</svg>`;
    const url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(FOTO[nm]) + '?width=600';
    return `<img class="img" src="${url}" alt="Foto ${nm}" style="object-fit:cover" onerror="this.onerror=null;this.src='data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}'">`;
}
/* RO01 */
function tampilCari() {
    pg(0, `<h1>Pencarian Venue</h1><div class="two srch"><div class="box"><div class="f sp"><h3>Filter Pencarian</h3><button class="o" onclick="cari()">↻ Reset</button></div>
${inp('Tanggal Acara', 'fd', '', 'date')}<div class="g" style="grid-template-columns:repeat(2,minmax(0,1fr))">${inp('Waktu Mulai', 'fa', '', 'time')}${inp('Waktu Selesai', 'fb', '', 'time')}</div>
${inp('Jenis Acara', 'fj', 'Seminar', 'text', 'placeholder="Ketik jenis acara"')}${inp('Jumlah Peserta', 'fp', '200', 'number')}<b>Kebutuhan Fasilitas</b>${checks(['Sound System', 'Proyektor', 'AC', 'Kursi', 'Meja'], ['Proyektor', 'AC', 'Kursi'])}<button class="full" onclick="hasil(true)">⌕ Cari Venue</button></div><div id="hs"></div></div>`);
    hasil();
}
function hasil(saring) {
    const p = +$('fp').value, need = [...document.querySelectorAll('.cb:checked')].map(x => x.value);
    const L = V.map((v, i) => [v, i]).filter(([v]) => !saring || v[2] >= p && need.every(n => v[3].some(f => f.startsWith(n) || n == 'Proyektor' && f == 'Layar presentasi' || n == 'Meja' && f == 'Meja rapat')));
    $('hs').innerHTML = `<h3>Hasil Pencarian <span class="m">${L.length} venue</span></h3>` + L.map(([v, i]) => `<div class="box venue">${gambar(v)}<div><h3>${v[0]}</h3><p class="m">▦ ${v[1]} | Maks. ${v[2]} orang</p>Fasilitas ${v[3].map(f => chip(f)).join(' ')}</div><div>${chip(v[4] ? '✓ Tersedia' : '⊗ Tidak Tersedia')}<button class="o" onclick="venue(${i})">Lihat Detail →</button></div></div>`).join('');
}
