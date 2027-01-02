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
/* ilustrasi SVG per venue: cadangan foto dan contoh lampiran Operational Staff */
function ilustrasi(nm) {
    let d;
    if (nm == 'Outdoor Garden')
        d = rc(0, 0, 120, 80, '#bfe3f2') + rc(0, 50, 120, 30, '#7bb865') + '<circle cx="98" cy="16" r="8" fill="#f2c14e"/>' + [18, 102].map(x => rc(x - 2, 38, 4, 18, '#7a5230') + `<circle cx="${x}" cy="34" r="13" fill="#2f7d4a"/>`).join('') + '<path d="M38 48L60 30L82 48Z" fill="#fff"/>' + rc(42, 48, 3, 14, '#8a8f94') + rc(75, 48, 3, 14, '#8a8f94') + rc(48, 58, 24, 6, '#c9973f');
    else if (nm.startsWith('Meeting'))
        d = rc(0, 0, 120, 80, '#eef2ef') + rc(36, 8, 48, 22, '#003d28') + rc(40, 12, 40, 14, '#8fd0b0') + rc(28, 44, 64, 20, '#a9744f') + [32, 47, 62, 77].map(x => rc(x, 35, 11, 8, '#374151') + rc(x, 66, 11, 8, '#374151')).join('');
    else if (nm == 'Auditorium')
        d = rc(0, 0, 120, 80, '#2a2230') + rc(20, 10, 80, 22, '#f4e3b2') + rc(8, 4, 14, 34, '#9b2f3a') + rc(98, 4, 14, 34, '#9b2f3a') + kursi(46, 8).replaceAll('#1f6b4d', '#c2414b');
    else
        d = rc(0, 0, 120, 80, '#f3ead9') + rc(0, 44, 120, 36, '#d9c6a3') + rc(28, 20, 64, 22, '#003d28') + rc(36, 23, 48, 13, '#e6f2ec') + [24, 60, 96].map(x => `<circle cx="${x}" cy="8" r="4" fill="#f2c14e"/>`).join('') + kursi(48, nm.startsWith('Grand') ? 9 : 6);
    return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice">${d}</svg>`).replace(/'/g, '%27');
}
/* foto yang diunggah Manager (MG01/MG02) dibaca dari data Manager di tab yang sama; foto pertama = foto utama */
const ID_MANAGER = { 'Ballroom A': 'A', 'Ballroom B': 'B', 'Grand Ballroom (A + B)': 'G', 'Auditorium': 'aud', 'Meeting Room 1': 'mr1', 'Meeting Room 2': 'mr2', 'Outdoor Garden': 'og' };
function daftarFoto(nm) {
    const bawaan = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(FOTO[nm]) + '?width=600';
    const m = baca(sessionStorage, 'nusa.mgr.data.v2', null), x = m && [...m.configs, ...m.venues].find(o => o.id == ID_MANAGER[nm]);
    const a = x ? x.photos.map(p => p.src || bawaan) : [];
    return a.length ? a : [bawaan];
}
const fotoImg = (nm, src, alt, cls) => `<img class="img ${cls || ''}" src="${src}" alt="${alt}" style="object-fit:cover" onerror="this.onerror=null;this.src='${ilustrasi(nm)}'">`;
const gambar = v => fotoImg(v.n, daftarFoto(v.n)[0], `Foto ${v.n}`);
/* galeri di Detail Venue: satu foto besar dan satu baris thumbnail */
function galeri(v) {
    const a = daftarFoto(v.n);
    return `<div class="galeri"><div id="gb">${fotoImg(v.n, a[0], `Foto 1 dari ${a.length}, ${v.n}`, 'besar')}</div>${a.length > 1 ? `<div class="strip" role="group" aria-label="Semua foto ${v.n}">${a.map((s, i) => `<button aria-label="Lihat foto ${i + 1}" aria-pressed="${!i}" onclick="pilihFoto(this,${V.indexOf(v)},${i})">${fotoImg(v.n, s, '')}</button>`).join('')}</div>` : ''}</div>`;
}
function pilihFoto(el, vi, i) {
    const nm = V[vi].n, a = daftarFoto(nm);
    $('gb').innerHTML = fotoImg(nm, a[i], `Foto ${i + 1} dari ${a.length}, ${nm}`, 'besar');
    el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b == el));
}
