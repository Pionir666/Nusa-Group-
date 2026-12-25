function tampilVenue(i) {
    const v = V[i];
    const L = v[1] == 'Boardroom' ? [['Boardroom', v[2], 'Peserta duduk mengelilingi meja rapat.']] : i == 0 ? [['Theater', 220, 'Kursi berjajar menghadap panggung tanpa meja peserta.'], ['Classroom', 140, 'Meja dan kursi berjajar menghadap panggung.'], ['Banquet', 120, 'Peserta duduk mengelilingi meja bundar.']] : [[v[1], v[2], 'Kursi berjajar menghadap panggung.']];
    pg(0, `<p class="m">⌂ Pencarian Venue › Detail Venue (${v[0]})</p><h1><button class="o" onclick="cari()">←</button> ${v[0]}</h1><b>Harga sewa: ${rp(harga)}</b><br><br><div class="g" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${L.map(x => `<div class="box"><h3>${x[0]}</h3><hr><p><b>Maks. ${x[1]} orang</b></p>${info('Fasilitas', v[3].join(', '))}${info('Ketentuan penggunaan', x[2])}<button class="o full" ${v[4] ? '' : 'disabled'} onclick="isi(${i},'${x[0]}',${x[1]})">Reservasikan Sementara</button></div>`).join('')}</div>`);
}
