/* MG01 — Daftar venue + ringkasan Ballroom (panel samping) */
const Page={
  id:'venue',
  summary(v){return{layouts:v.layouts.map(l=>l.name).join(', '),sub:v.fixed?'Layout tetap':v.layouts.length+' layout',cap:'Maks. '+Math.max(...v.layouts.map(l=>+l.cap))+' orang'}},
  view(){
    const D=S.data,rows=[];
    const bc=D.configs,bmax=Math.max(...bc.flatMap(c=>c.layouts.map(l=>+l.cap))),bprices=bc.map(c=>+c.price);
    rows.push(`<tr><td><div class="n-venuecell">${thumb(bc[0])}<div><span class="n-cell-strong">Ballroom</span><span class="n-cell-sub">3 konfigurasi (A, B, A + B)</span></div></div></td><td>Theater, Classroom, Banquet</td><td>Maks. ${bmax} orang</td><td>${rp(Math.min(...bprices))} – ${rp(Math.max(...bprices))}</td><td class="n-right"><div class="n-actions"><button class="n-btn n-btn--secondary n-btn--sm" data-act="open-ballroom">${ic('eye')}Lihat</button></div></td></tr>`);
    D.venues.forEach(v=>{const s=Page.summary(v);rows.push(`<tr><td><div class="n-venuecell">${thumb(v)}<div><span class="n-cell-strong">${esc(v.name)}</span><span class="n-cell-sub">${s.sub}</span></div></div></td><td>${esc(s.layouts)}</td><td>${s.cap}</td><td>${rp(v.price)}</td><td class="n-right"><div class="n-actions"><a class="n-btn n-btn--secondary n-btn--sm" href="venue-ubah.html?id=${v.id}" aria-label="Ubah ${esc(v.name)}">${ic('pencil')}Ubah</a></div></td></tr>`)});
    return shell('venue',pagehead('Venue','Kelola informasi venue yang disewakan. Pilih Ubah pada baris venue untuk membuka halaman ubahnya.')+
    `<div class="n-note" style="margin-bottom:var(--n-s4)"><b>Kenapa Ballroom hanya bisa dilihat?</b> Ballroom dikelola sebagai 3 konfigurasi (Ballroom A, Ballroom B, Grand Ballroom A + B). Layout, kapasitas, foto, dan harganya diatur di menu Konfigurasi Ballroom.</div>
    <div class="n-tablewrap"><table class="n-table"><thead><tr><th style="width:30%">Venue</th><th style="width:23%">Layout tersedia</th><th style="width:15%">Kapasitas</th><th style="width:20%">Harga sewa</th><th class="n-right">Aksi</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`);
  },
  overlay(){return U().drawer?Page.drawer():''},
  drawer(){
    return `<div class="n-scrim" style="justify-content:flex-end;padding:0" data-act="close-drawer"></div><aside class="n-drawer" role="dialog" aria-modal="true" aria-labelledby="dr-t"><div class="n-card__head" style="padding:var(--n-s5)"><div><h2 id="dr-t" style="font-size:var(--n-fs-lg)">Ballroom</h2><p>Satu venue fisik, disewakan sebagai 3 konfigurasi</p></div><button class="n-btn n-btn--ghost n-btn--icon" data-act="close-drawer" aria-label="Tutup">${ic('x')}</button></div>
  <div class="n-drawer__body">${alertBox('info','Ballroom tidak diubah dari sini','<span>Foto, layout, fasilitas, dan harga Ballroom diatur di menu Konfigurasi Ballroom.</span>')}
  <h3 style="font-size:var(--n-fs-md)">3 konfigurasi penyewaan</h3>
  ${S.data.configs.map(c=>`<div class="n-configcard" style="cursor:default">${thumb(c)}<div class="n-f1"><div style="display:flex;justify-content:space-between"><h3>${esc(c.name)}</h3><b>${rp(c.price)}</b></div><span class="n-cell-sub">${c.layouts.map(l=>l.name+' '+l.cap).join(' · ')}</span></div></div>`).join('')}
  <div class="n-note"><b>Hubungan ketersediaan.</b> Grand Ballroom dipesan: Ballroom A dan B tidak bisa disewa pada waktu yang sama. Ballroom A dan B boleh disewa bersamaan oleh pelanggan berbeda.</div></div>
  <div class="n-drawer__foot"><button class="n-btn n-btn--secondary" data-act="close-drawer">Tutup</button><a class="n-btn n-btn--primary" href="ballroom.html">Buka Konfigurasi Ballroom ${ic('arrowR')}</a></div></aside>`;
  },
  actions:{
    'open-ballroom'(){U().drawer=true;render()},
    'close-drawer'(){U().drawer=false;render()}
  },
  onEscape(){if(U().drawer){U().drawer=false;render();return true}return false}
};
App.mount(Page);
