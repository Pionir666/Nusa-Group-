/* MG03 — Penutupan venue: daftar periode, pop-up tambah/ubah, deteksi bentrok, hapus */
const Page={
  id:'penutupan',
  view(){
    const list=[...S.data.closures].sort((a,b)=>a.start.localeCompare(b.start));
    const rows=list.length?list.map(c=>`<tr><td class="n-cell-strong">${esc(c.venue)}</td><td>${fDate(c.start)}</td><td>${fTime(c.start)}</td><td>${fDate(c.end)}</td><td>${fTime(c.end)}</td><td>${esc(c.reason)}</td><td class="n-right"><div class="n-actions"><button class="n-btn n-btn--secondary n-btn--sm" data-act="edit-closure" data-id="${c.id}" aria-label="Ubah penutupan ${esc(c.venue)}">${ic('pencil')}Ubah</button><button class="n-btn n-btn--danger n-btn--sm" data-act="del-closure" data-id="${c.id}" aria-label="Hapus penutupan ${esc(c.venue)}">${ic('trash')}Hapus</button></div></td></tr>`).join('')
     :`<tr><td colspan="7"><div class="n-empty">${ic('cal')}<b>Belum ada periode penutupan</b><span>Tambahkan periode ketika venue tidak dapat disewakan.</span></div></td></tr>`;
    return shell('penutupan',pagehead('Penutupan Venue','Atur periode ketika venue tidak dapat disewakan untuk perawatan atau keperluan internal.',`<button class="n-btn n-btn--primary" data-act="add-closure">${ic('plus')}Tambah periode penutupan</button>`)+
    `<div class="n-tablewrap"><div class="n-card__head"><h3>Periode penutupan tercatat</h3></div><table class="n-table"><thead><tr><th>Venue</th><th>Tanggal mulai</th><th>Jam mulai</th><th>Tanggal selesai</th><th>Jam selesai</th><th style="width:22%">Alasan</th><th class="n-right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="n-help" style="margin-top:var(--n-s3)">Tambah dan Ubah membuka jendela kecil di atas daftar ini, sehingga daftar tetap terlihat.</p>`);
  },

  /* dampak penutupan pada venue terkait (Ballroom A/B/Grand saling bergantung) */
  impact(venue){
    if(!venue)return '';
    const row=(n,ok)=>`<div class="n-impact"><span>${esc(n)}</span>${pill(ok?'Tetap tersedia':'Tidak tersedia',ok?'success':'danger')}</div>`;
    let rows;
    if(venue==='Ballroom A')rows=row('Ballroom A',0)+row('Grand Ballroom (A + B)',0)+row('Ballroom B',1);
    else if(venue==='Ballroom B')rows=row('Ballroom B',0)+row('Grand Ballroom (A + B)',0)+row('Ballroom A',1);
    else if(venue.startsWith('Seluruh'))rows=row('Ballroom A',0)+row('Ballroom B',0)+row('Grand Ballroom (A + B)',0);
    else rows=row(venue,0);
    return `<div class="n-note" style="background:var(--n-surface)"><b>Dampak penutupan ${esc(venue)} pada periode ini</b><div style="margin:8px 0">${rows}</div>
  <div class="n-impact" style="display:block"><b>Reservation Officer</b><div>Tidak menawarkan konfigurasi atau venue yang tertutup untuk reservasi baru pada periode ini.</div></div>
  <div class="n-impact" style="display:block"><b>Operational Staff</b><div>Tidak ada checklist yang berubah, karena penutupan yang berbenturan dengan reservasi aktif ditolak sistem.</div></div></div>`;
  },
  validate(f){
    const map={},list=[];const add=(k,l,m)=>{map[k]=m;list.push({key:k,label:l,msg:m})};
    if(!f.venue)add('c-venue','Venue','pilih venue');
    if(!f.sd)add('c-sd','Tanggal mulai','wajib diisi');if(!f.st)add('c-st','Jam mulai','wajib diisi');
    if(!f.ed)add('c-ed','Tanggal selesai','wajib diisi');if(!f.et)add('c-et','Jam selesai','wajib diisi');
    if(f.sd&&f.st&&f.ed&&f.et&&(f.ed+'T'+f.et)<=(f.sd+'T'+f.st))add('c-ed','Waktu selesai','harus setelah waktu mulai');
    if(!f.reason.trim())add('c-reason','Alasan penutupan','wajib diisi');
    return{map,list};
  },
  /* reservasi aktif yang berbenturan dengan periode penutupan */
  conflicts(venue,start,end){
    const u=unitsOf(venue);
    return S.data.reservations.filter(r=>ACTIVE.includes(r.status)&&unitsOf(r.venue).some(x=>u.includes(x))&&r.start<end&&r.end>start).sort((a,b)=>a.start.localeCompare(b.start));
  },
  overlay(){
    const f=U().close;if(!f)return '';
    const er=f.errors||{map:{},list:[]},m=er.map;
    const conf=f.conflicts&&f.conflicts.length?`<div class="n-alert n-alert--error" role="alert" id="err-summary" tabindex="-1" style="flex-direction:column;gap:var(--n-s3)"><div style="display:flex;gap:var(--n-s3)">${ic('alert')}<div><span class="n-alert__title">Penutupan belum dapat disimpan</span>Periode ini berbenturan dengan ${f.conflicts.length} reservasi aktif:</div></div>
    ${f.conflicts.map(r=>`<div class="n-conflict">${pill(r.status,statusKind(r.status))}<div><b>${esc(r.venue)}</b> · ${esc(r.event)}<br><span class="n-muted">${fDate(r.start)}, ${fTime(r.start)}–${fTime(r.end)}</span></div></div>`).join('')}
    <div>Ubah tanggal atau jam penutupan agar tidak berbenturan, atau hubungi Reservation Officer untuk memindahkan reservasi tersebut.</div></div>`:'';
    const sum=er.list.length&&!conf?alertBox('error',`${er.list.length} isian belum lengkap`,`<ul>${er.list.map(x=>`<li><a href="#" data-act="goto-field" data-k="${x.key}">${esc(x.label)}</a>: ${esc(x.msg)}</li>`).join('')}</ul>`):'';
    const cf=!!conf;
    const inv=k=>m[k]||(cf&&(k==='c-sd'||k==='c-ed'));
    return `<div class="n-scrim" data-act="close-modal-bg"><div class="n-modal" role="dialog" aria-modal="true" aria-labelledby="cm-t" data-stop="1"><div class="n-modal__head"><div><h2 id="cm-t">${f.mode==='add'?'Tambah periode penutupan':'Ubah periode penutupan'}</h2><p>${f.mode==='add'?'Pilih venue, tanggal, jam, dan alasan penutupan.':esc(f.venue||'')}</p></div><button class="n-btn n-btn--ghost n-btn--icon" data-act="close-modal" aria-label="Tutup">${ic('x')}</button></div>
  <div class="n-modal__body">${conf}${sum}
   ${field('c-venue','Venue',`<select class="n-select ${m['c-venue']?'is-invalid':''}" id="c-venue" data-b="c:venue" data-rerender="1"><option value="">Pilih venue</option>${ALL_VENUES.map(v=>`<option ${f.venue===v?'selected':''}>${esc(v)}</option>`).join('')}</select>`,{err:m['c-venue']})}
   <div class="n-grid2">${field('c-sd','Tanggal mulai',`<input type="date" class="n-input ${inv('c-sd')?'is-invalid':''}" id="c-sd" data-b="c:sd" value="${esc(f.sd)}">`,{err:m['c-sd']})}${field('c-st','Jam mulai',`<input type="time" class="n-input ${m['c-st']?'is-invalid':''}" id="c-st" data-b="c:st" value="${esc(f.st)}">`,{err:m['c-st']})}</div>
   <div class="n-grid2">${field('c-ed','Tanggal selesai',`<input type="date" class="n-input ${inv('c-ed')?'is-invalid':''}" id="c-ed" data-b="c:ed" value="${esc(f.ed)}">`,{err:m['c-ed']})}${field('c-et','Jam selesai',`<input type="time" class="n-input ${m['c-et']?'is-invalid':''}" id="c-et" data-b="c:et" value="${esc(f.et)}">`,{err:m['c-et']})}</div>
   ${field('c-reason','Alasan penutupan',`<input class="n-input ${m['c-reason']?'is-invalid':''}" id="c-reason" maxlength="100" placeholder="Contoh: Perawatan AC" data-b="c:reason" value="${esc(f.reason)}">`,{err:m['c-reason']})}
   ${Page.impact(f.venue)}</div>
  <div class="n-modal__foot"><button class="n-btn n-btn--secondary" data-act="close-modal">Batal</button><button class="n-btn n-btn--primary" data-act="save-closure">Simpan penutupan</button></div></div></div>`;
  },
  actions:{
    'add-closure'(){const u=U();u.close={mode:'add',venue:'',sd:'',st:'',ed:'',et:'',reason:'',errors:null,conflicts:null};u.focus='c-venue';render()},
    'edit-closure'(t){const u=U(),c=S.data.closures.find(x=>x.id===t.dataset.id);u.close={mode:'edit',id:c.id,venue:c.venue,sd:c.start.slice(0,10),st:c.start.slice(11,16),ed:c.end.slice(0,10),et:c.end.slice(11,16),reason:c.reason,errors:null,conflicts:null};u.focus='c-venue';render()},
    'close-modal'(){U().close=null;render()},
    'close-modal-bg'(t,e){if(e.target===t){U().close=null;render()}},
    'save-closure'(){
      const u=U(),f=u.close;f.errors=Page.validate(f);f.conflicts=null;
      if(f.errors.list.length){u.focus='err-summary';render();return}
      const start=f.sd+'T'+f.st,end=f.ed+'T'+f.et;
      const cf=Page.conflicts(f.venue,start,end);
      if(cf.length){f.conflicts=cf;u.focus='err-summary';render();return}
      if(f.mode==='add')S.data.closures.push({id:uid('c'),venue:f.venue,start,end,reason:f.reason.trim()});
      else Object.assign(S.data.closures.find(c=>c.id===f.id),{venue:f.venue,start,end,reason:f.reason.trim()});
      Store.save();u.close=null;
      toast(f.mode==='add'?`Periode penutupan ${esc(f.venue)} disimpan. Venue tidak tersedia untuk reservasi baru pada periode itu.`:`Periode penutupan ${esc(f.venue)} diperbarui.`);
    },
    'del-closure'(t){
      const c=S.data.closures.find(x=>x.id===t.dataset.id);
      confirmDialog({title:'Hapus periode penutupan?',body:`<b>${esc(c.venue)}</b><br>${fDate(c.start)}, ${fTime(c.start)} – ${fDate(c.end)}, ${fTime(c.end)}<br><span class="n-muted">${esc(c.reason)}</span><p style="margin:12px 0 0">Setelah dihapus, venue tersedia kembali untuk reservasi baru pada periode ini.</p>`,yes:'Ya, hapus',no:'Batal',danger:1,onYes:()=>{S.data.closures=S.data.closures.filter(x=>x.id!==c.id);Store.save();toast('Periode penutupan dihapus.')}});
    }
  },
  onInput(k,a,b,t){const u=U();if(k==='c'){u.close[a]=t.value;clearErr(t,u.close.errors,u);if(t.dataset.rerender){u.focus=t.id;render()}}},
  onEscape(){if(U().close){U().close=null;render();return true}return false}
};
App.mount(Page);
