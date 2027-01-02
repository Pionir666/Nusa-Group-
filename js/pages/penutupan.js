/* MG03 — Penutupan venue: daftar periode, pop-up tambah/ubah, deteksi bentrok, hapus */
const Page={
  id:'penutupan',
  view(){
    const list=[...S.data.closures].sort((a,b)=>a.start.localeCompare(b.start));
    const rows=list.length?list.map(c=>`<tr><td class="n-cell-strong">${esc(c.venue)}</td><td>${fDate(c.start)}</td><td>${fTime(c.start)}</td><td>${fDate(c.end)}</td><td>${fTime(c.end)}</td><td>${esc(c.reason)}</td><td class="n-right"><div class="n-actions"><button class="n-btn n-btn--secondary n-btn--sm" data-act="edit-closure" data-id="${c.id}" aria-label="Ubah penutupan ${esc(c.venue)}">${ic('pencil')}Ubah</button><button class="n-btn n-btn--danger n-btn--sm" data-act="del-closure" data-id="${c.id}" aria-label="Hapus penutupan ${esc(c.venue)}">${ic('trash')}Hapus</button></div></td></tr>`).join('')
     :`<tr><td colspan="7"><div class="n-empty">${ic('cal')}<b>Belum ada periode penutupan</b><span>Tambahkan periode ketika venue tidak dapat disewakan.</span></div></td></tr>`;
    return shell('penutupan',pagehead('Penutupan Venue','Atur periode ketika venue tidak dapat disewakan untuk perawatan atau keperluan internal.',`<button class="n-btn n-btn--primary" data-act="add-closure">${ic('plus')}Tambah periode penutupan</button>`)+
    `<div class="n-tablewrap"><div class="n-card__head"><h3>Periode penutupan tercatat</h3></div><table class="n-table"><thead><tr><th>Venue</th><th>Tanggal mulai</th><th>Jam mulai</th><th>Tanggal selesai</th><th>Jam selesai</th><th style="width:22%">Alasan</th><th class="n-right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>`);
  },

  /* ---------- dampak penutupan (lihat docs/dampak-penutupan.md) ----------
     Diperiksa otomatis setelah venue, tanggal, dan jam lengkap, lalu diperiksa ulang saat disimpan. */
  /* venue yang ikut tertutup; Ballroom A, B, dan Grand Ballroom memakai area yang sama */
  affected(venue){
    if(!UNITS[venue])return[[venue,false]];
    const u=unitsOf(venue);
    return ['Ballroom A','Ballroom B','Grand Ballroom (A + B)'].map(v=>[v,!unitsOf(v).some(x=>u.includes(x))]).sort((a,b)=>a[1]-b[1]);
  },
  venueHelp(v){
    return v==='Ballroom A'||v==='Ballroom B'?`Grand Ballroom (A + B) ikut tertutup otomatis. ${v==='Ballroom A'?'Ballroom B':'Ballroom A'} tetap bisa disewa.`
      :UNITS[v]?'Ballroom A, Ballroom B, dan Grand Ballroom tertutup sekaligus.'
      :v?'Hanya venue ini yang tertutup.':'Satu periode untuk satu pilihan venue.';
  },
  check(f){
    const need=[[f.venue,'venue'],[f.sd,'tanggal mulai'],[f.st,'jam mulai'],[f.ed,'tanggal selesai'],[f.et,'jam selesai']].filter(x=>!x[0]).map(x=>x[1]);
    if(need.length)return{state:'kurang',need};
    const start=f.sd+'T'+f.st,end=f.ed+'T'+f.et;
    if(end<=start)return{state:'waktu'};
    return{state:'hasil',list:Page.conflicts(f.venue,start,end)};
  },
  conflictRows:list=>list.map(r=>`<div class="n-conflict">${pill(r.status,statusKind(r.status))}<div><b>${esc(r.venue)}</b> · ${esc(r.event)}<br><span class="n-muted">${fDate(r.start)}, ${fTime(r.start)}–${fTime(r.end)}</span></div></div>`).join(''),
  impact(f){
    const c=f.checking?{state:'periksa'}:Page.check(f);
    const line=(k,icn,t)=>`<div class="n-check n-check--${k}">${icn}<div>${t}</div></div>`;
    const body={
      kurang:()=>line('wait',ic('info'),`Lengkapi ${c.need.join(', ')}. Dampak diperiksa otomatis setelah semuanya terisi.`),
      waktu:()=>line('wait',ic('info'),'Waktu selesai harus setelah waktu mulai. Dampak diperiksa setelah waktunya benar.'),
      periksa:()=>line('wait','<span class="n-spin" aria-hidden="true"></span>','Memeriksa reservasi pada periode ini…'),
      hasil:()=>(c.list.length
          ?line('bad',ic('alert'),`<b>${c.list.length} reservasi aktif berbenturan.</b> Penutupan belum dapat disimpan.`)+(f.conflicts?'':Page.conflictRows(c.list))
          :line('ok',ic('check'),'<b>Tidak ada reservasi yang berbenturan.</b> Penutupan dapat disimpan.'))
        +`<div>${Page.affected(f.venue).map(([n,ok])=>`<div class="n-impact"><span>${esc(n)}</span>${pill(ok?'Tetap tersedia':'Tidak tersedia',ok?'success':'danger')}</div>`).join('')}</div>`
    }[c.state]();
    return `<b>Dampak penutupan</b>${body}`;
  },
  /* jeda singkat supaya tidak memeriksa pada setiap ketikan; hanya kotak dampak yang digambar ulang */
  recheck(){
    const f=U().close;if(!f)return;
    const draw=()=>{const el=document.getElementById('impact');if(el&&U().close===f)el.innerHTML=Page.impact(f)};
    clearTimeout(Page.timer);f.checking=Page.check(f).state==='hasil';draw();
    if(f.checking)Page.timer=setTimeout(()=>{f.checking=false;draw()},400);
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
    ${Page.conflictRows(f.conflicts)}
    <div>Ubah tanggal atau jam penutupan agar tidak berbenturan, atau hubungi Reservation Officer untuk memindahkan reservasi tersebut.</div></div>`:'';
    const sum=er.list.length&&!conf?alertBox('error',`${er.list.length} isian belum lengkap`,`<ul>${er.list.map(x=>`<li><a href="#" data-act="goto-field" data-k="${x.key}">${esc(x.label)}</a>: ${esc(x.msg)}</li>`).join('')}</ul>`):'';
    const cf=!!conf;
    const inv=k=>m[k]||(cf&&(k==='c-sd'||k==='c-ed'));
    return `<div class="n-scrim" data-act="close-modal-bg"><div class="n-modal" role="dialog" aria-modal="true" aria-labelledby="cm-t" data-stop="1"><div class="n-modal__head"><div><h2 id="cm-t">${f.mode==='add'?'Tambah periode penutupan':'Ubah periode penutupan'}</h2><p>${f.mode==='add'?'Pilih venue, tanggal, jam, dan alasan penutupan.':esc(f.venue||'')}</p></div><button class="n-btn n-btn--ghost n-btn--icon" data-act="close-modal" aria-label="Tutup">${ic('x')}</button></div>
  <div class="n-modal__body">${conf}${sum}
   ${field('c-venue','Venue',`<select class="n-select ${m['c-venue']?'is-invalid':''}" id="c-venue" data-b="c:venue" aria-describedby="c-venue-help"><option value="">Pilih venue</option>${[['Ballroom',ALL_VENUES.filter(v=>UNITS[v])],['Venue lain',ALL_VENUES.filter(v=>!UNITS[v])]].map(([g,a])=>`<optgroup label="${g}">${a.map(v=>`<option ${f.venue===v?'selected':''}>${esc(v)}</option>`).join('')}</optgroup>`).join('')}</select><div class="n-help" id="c-venue-help">${Page.venueHelp(f.venue)}</div>`,{err:m['c-venue']})}
   <div class="n-help">Tanggal dan jam bisa diketik, atau dipilih lewat ikon di kanan isian.</div>
   <div class="n-grid2">${pickField('date','c-sd','Tanggal mulai','c:sd',f.sd,{err:m['c-sd'],bad:inv('c-sd')})}${pickField('time','c-st','Jam mulai','c:st',f.st,{err:m['c-st']})}</div>
   <div class="n-grid2">${pickField('date','c-ed','Tanggal selesai','c:ed',f.ed,{err:m['c-ed'],bad:inv('c-ed')})}${pickField('time','c-et','Jam selesai','c:et',f.et,{err:m['c-et']})}</div>
   ${field('c-reason','Alasan penutupan',`<input class="n-input ${m['c-reason']?'is-invalid':''}" id="c-reason" maxlength="100" placeholder="Contoh: Perawatan AC" data-b="c:reason" value="${esc(f.reason)}">`,{err:m['c-reason']})}
   <section class="n-note n-impactbox" id="impact" aria-live="polite">${Page.impact(f)}</section></div>
  <div class="n-modal__foot"><button class="n-btn n-btn--secondary" data-act="close-modal">Batal</button><button class="n-btn n-btn--primary" data-act="save-closure">Simpan penutupan</button></div></div></div>`;
  },
  actions:{
    'add-closure'(){const u=U();u.close={mode:'add',venue:'',sd:'',st:'',ed:'',et:'',reason:'',errors:null,conflicts:null};u.focus='c-venue';render()},
    'edit-closure'(t){const u=U(),c=S.data.closures.find(x=>x.id===t.dataset.id);u.close={mode:'edit',id:c.id,venue:c.venue,sd:c.start.slice(0,10),st:c.start.slice(11,16),ed:c.end.slice(0,10),et:c.end.slice(11,16),reason:c.reason,errors:null,conflicts:null};u.focus='c-venue';render()},
    'close-modal'(){U().close=null;render()},
    'close-modal-bg'(t,e){if(e.target===t){U().close=null;render()}},
    'save-closure'(){
      const u=U(),f=u.close;clearTimeout(Page.timer);f.checking=false;f.errors=Page.validate(f);f.conflicts=null;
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
  onInput(k,a,b,t){const u=U();if(k==='c'){u.close[a]=t.value;clearErr(t,u.close.errors,u);if(a==='venue')document.getElementById('c-venue-help').textContent=Page.venueHelp(t.value);if(a!=='reason')Page.recheck()}},
  onEscape(){if(U().close){U().close=null;render();return true}return false}
};
App.mount(Page);
