/* Editor venue/konfigurasi bersama (MG01 Ubah venue dan MG02 Konfigurasi Ballroom):
   draft, validasi, kartu foto, kartu layout, popover fasilitas.
   Halaman memasang: actions, onInput, onChange, onKeydown, onOutside, beforeAct, afterRender, onEscape. */
const Editor={
  start(kind,id){
    const src=kind==='venue'?S.data.venues.find(v=>v.id===id):S.data.configs.find(c=>c.id===id);
    if(!src)return null;
    const d=clone(src);d.price=String(d.price);d.layouts.forEach(l=>l.cap=String(l.cap));
    U().edit={kind,id,draft:d,errors:null,dirty:false,photoErr:''};U().pop=null;
    return U().edit;
  },
  validate(d){
    const map={},list=[];const add=(key,label,msg)=>{map[key]=msg;list.push({key,label,msg})};
    if(d.kind==='venue'&&!String(d.name).trim())add('f-name','Nama venue','wajib diisi');
    const p=String(d.price).trim();
    if(!p)add('f-price','Harga sewa','wajib diisi, angka saja');
    else if(!/^\d+$/.test(p))add('f-price','Harga sewa','gunakan angka saja, tanpa titik atau koma');
    else if(+p<=0)add('f-price','Harga sewa','harus lebih dari 0');
    const seen={};
    d.layouts.forEach((l,i)=>{const nm=String(l.name).trim();const lab=nm||('layout ke-'+(i+1));
      if(!nm)add(`lc${i}-name`,'Nama layout ke-'+(i+1),'wajib diisi');
      else if(seen[nm.toLowerCase()])add(`lc${i}-name`,'Nama layout '+nm,'sudah dipakai layout lain');
      seen[nm.toLowerCase()]=1;
      const c=String(l.cap).trim();
      if(!c)add(`lc${i}-cap`,'Kapasitas layout '+lab,'wajib diisi, angka saja');
      else if(!/^\d+$/.test(c)||+c<=0)add(`lc${i}-cap`,'Kapasitas layout '+lab,'harus berupa angka lebih dari 0');
    });
    if(!d.layouts.length)add('addlayout','Layout','minimal harus ada satu layout');
    return{map,list};
  },
  /* tulis draft ke data (sumber) */
  apply(ed){
    const d=ed.draft;
    const src=ed.kind==='venue'?S.data.venues.find(v=>v.id===ed.id):S.data.configs.find(c=>c.id===ed.id);
    Object.assign(src,{name:d.name,desc:d.desc,price:+d.price,photos:d.photos,layouts:d.layouts.map(l=>({id:l.id,name:l.name.trim(),cap:+l.cap,facilities:l.facilities,terms:l.terms}))});
    return Store.save();
  },

  /* ---------- tampilan ---------- */
  photoCard(ed){
    const ph=ed.draft.photos,main=ph[0];
    return `<div class="n-card"><div class="n-card__head"><div><h3>${ed.kind==='config'?'Foto konfigurasi':'Foto venue'}</h3><p>Tampil di tampilan Reservation Officer dan Operational Staff.</p></div></div>
  <div class="n-card__body"><div style="display:flex;gap:var(--n-s4);align-items:flex-start;flex-wrap:wrap">
   ${main?`<div class="n-photo n-photo--main" style="${photoStyle(main)}" role="img" aria-label="Foto utama"><span class="n-photo__tag">Foto utama</span><button class="n-photo__x" data-act="del-photo" data-i="0" aria-label="Hapus foto utama">${ic('x')}</button></div>`:`<div class="n-photo n-photo--main n-photo--empty" style="font-size:13px">${ic('image')}<br>Belum ada foto untuk ${ed.kind==='config'?'konfigurasi':'venue'} ini</div>`}
   <div style="display:grid;grid-template-columns:repeat(2,104px);gap:var(--n-s3)">
    ${ph.slice(1).map((p,i)=>`<div class="n-photo n-photo--tile" style="${photoStyle(p)}" role="img" aria-label="Foto ${i+2}"><button class="n-photo__x" data-act="del-photo" data-i="${i+1}" aria-label="Hapus foto ${i+2}">${ic('x')}</button><button class="n-photo__setmain" data-act="main-photo" data-i="${i+1}">Jadikan utama</button></div>`).join('')}
    ${ph.length<4?`<button class="n-upload" data-act="pick-photo" id="upload-btn" style="border-style:dashed">${ic('upload')}Unggah</button>`:''}
   </div></div>
   ${ed.photoErr?`<div class="n-error-text" role="alert">${ic('alert')}<span>${esc(ed.photoErr)}</span></div>`:''}
   <div class="n-help">JPG atau PNG, maksimal 2 MB per foto, maksimal 4 foto. Foto pertama menjadi foto utama.</div>
   <input type="file" id="photo-input" accept="image/jpeg,image/png" multiple hidden></div></div>`;
  },
  layoutCard(ed,l,i,fixed){
    const err=(ed.errors&&ed.errors.map)||{};const d=ed.draft;
    const canRemove=!fixed&&d.layouts.length>1;
    return `<div class="n-layoutcard" data-li="${i}"><div class="n-layoutcard__head"><h3>Layout ${i+1}</h3>${canRemove?`<button class="n-btn n-btn--ghost n-btn--sm n-btn--icon" data-act="del-layout" data-i="${i}" aria-label="Hapus layout ${esc(l.name||i+1)}">${ic('trash')}</button>`:''}</div>
  <div class="n-row">
   <div class="n-f1">${field(`lc${i}-name`,'Layout',`<input class="n-input ${err[`lc${i}-name`]?'is-invalid':''}" id="lc${i}-name" data-b="l:${i}:name" value="${esc(l.name)}" ${fixed?'readonly aria-readonly="true"':''} ${err[`lc${i}-name`]?`aria-invalid="true" aria-describedby="lc${i}-name-err"`:''}>`,{err:err[`lc${i}-name`],help:fixed?'Layout Auditorium tetap dan tidak dapat diubah.':''})}</div>
   <div style="width:150px">${field(`lc${i}-cap`,'Kapasitas',`<div class="n-affix"><input class="n-input ${err[`lc${i}-cap`]?'is-invalid':''}" id="lc${i}-cap" inputmode="numeric" data-b="l:${i}:cap" value="${esc(l.cap)}" placeholder="Contoh: 32" ${err[`lc${i}-cap`]?`aria-invalid="true" aria-describedby="lc${i}-cap-err"`:''}><span class="n-affix__suf">orang</span></div>`,{err:err[`lc${i}-cap`]})}</div>
  </div>
  <div class="n-field"><span class="n-label" id="fl${i}">Fasilitas layout ini</span><div class="n-chips" role="list" aria-labelledby="fl${i}">
    ${l.facilities.map((f,j)=>`<span class="n-chip" role="listitem">${esc(f)}<button data-act="del-fac" data-i="${i}" data-j="${j}" aria-label="Hapus fasilitas ${esc(f)}">${ic('x')}</button></span>`).join('')}
    <button class="n-chip n-chip--add" id="addfac${i}" data-act="open-pop" data-i="${i}" aria-haspopup="dialog">${ic('plus')}Tambah fasilitas</button></div></div>
  ${field(`lc${i}-terms`,'Ketentuan penggunaan layout ini',`<textarea class="n-textarea" id="lc${i}-terms" data-b="l:${i}:terms" rows="3">${esc(l.terms)}</textarea>`)}</div>`;
  },
  errorSummary(ed){
    const e=ed.errors;if(!e||!e.list.length)return '';
    return alertBox('error',`${e.list.length} isian belum lengkap`,`<span>Lengkapi isian berikut sebelum menyimpan:</span><ul>${e.list.map(x=>`<li><a href="#" data-act="goto-field" data-k="${x.key}">${esc(x.label)}</a>: ${esc(x.msg)}</li>`).join('')}</ul>`);
  },
  /* popover tambah fasilitas */
  overlay(){
    const ed=U().edit,pp=U().pop;if(!ed||!pp)return '';
    const lay=ed.draft.layouts[pp.i];if(!lay)return '';
    /* pilihan bawaan = fasilitas dari SRS yang belum ada di layout ini; fasilitas lain diketik (custom) */
    const sug=COMMON_FACILITIES.filter(f=>!lay.facilities.some(x=>x.toLowerCase()===f.toLowerCase()));
    return `<div class="n-popover" id="pop" role="dialog" aria-labelledby="pop-t" style="left:${pp.x}px;top:${pp.y}px"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h3 id="pop-t" style="font-size:var(--n-fs-md)">Tambah fasilitas</h3><div class="n-help">Hanya untuk layout ${esc(lay.name||'ini')}</div></div><button class="n-btn n-btn--ghost n-btn--sm n-btn--icon" data-act="close-pop" aria-label="Tutup">${ic('x')}</button></div>
  <div class="n-field"><span class="n-label">Pilih dari fasilitas bawaan</span><div class="n-chips">${sug.length?sug.map(f=>`<button class="n-chip n-chip--suggest" data-act="pop-sug" data-f="${esc(f)}" aria-pressed="${pp.sel.includes(f)}">${esc(f)}</button>`).join(''):'<span class="n-help">Semua fasilitas bawaan sudah ada di layout ini.</span>'}</div></div>
  ${field('pop-input','Atau ketik fasilitas baru (custom)',`<input class="n-input ${pp.err?'is-invalid':''}" id="pop-input" placeholder="Contoh: Whiteboard" value="${esc(pp.text)}" data-b="pop:text" autocomplete="off">`,{err:pp.err})}
  <div style="display:flex;justify-content:flex-end;gap:var(--n-s3)"><button class="n-btn n-btn--secondary" data-act="close-pop">Batal</button><button class="n-btn n-btn--primary" data-act="pop-add">Tambah</button></div></div>`;
  },
  /* isi halaman editor (kartu informasi + foto + layout + tombol) */
  body(ed,fixed){
    const d=ed.draft,err=(ed.errors&&ed.errors.map)||{};
    const info=ed.kind==='venue'?`<div class="n-card"><div class="n-card__head"><h3>Informasi venue</h3></div><div class="n-card__body">
   <div class="n-row"><div class="n-f1">${field('f-name','Nama venue',`<input class="n-input ${err['f-name']?'is-invalid':''}" id="f-name" data-b="f:name" value="${esc(d.name)}" ${err['f-name']?'aria-invalid="true" aria-describedby="f-name-err"':''}>`,{err:err['f-name']})}</div>
   <div class="n-f1">${field('f-price','Harga sewa',`<div class="n-affix"><span class="n-affix__pre">Rp</span><input class="n-input ${err['f-price']?'is-invalid':''}" id="f-price" inputmode="numeric" data-b="f:price" value="${esc(d.price)}" placeholder="Contoh: 4000000" ${err['f-price']?'aria-invalid="true" aria-describedby="f-price-err"':''}></div>`,{err:err['f-price'],help:'Angka saja, tanpa titik atau koma.'})}</div></div>
   ${field('f-desc','Deskripsi',`<textarea class="n-textarea" id="f-desc" data-b="f:desc" rows="3">${esc(d.desc)}</textarea>`,{opt:1})}</div></div>`
    :`<div class="n-card"><div class="n-card__head"><div><h3>${esc(d.name)}</h3><p>${esc(d.area)} · nama konfigurasi tetap</p></div></div><div class="n-card__body">
   ${field('f-price','Harga sewa',`<div class="n-affix" style="max-width:360px"><span class="n-affix__pre">Rp</span><input class="n-input ${err['f-price']?'is-invalid':''}" id="f-price" inputmode="numeric" data-b="f:price" value="${esc(d.price)}" placeholder="Contoh: 12000000" ${err['f-price']?'aria-invalid="true" aria-describedby="f-price-err"':''}></div>`,{err:err['f-price'],help:'Angka saja, tanpa titik atau koma.'})}</div></div>`;
    return `${alertBox('info','Perubahan hanya berlaku untuk reservasi baru','<span>Reservasi yang sudah dibuat tidak berubah. Foto yang diganti langsung tampil di tampilan Reservation Officer dan Operational Staff.</span>')}
  ${Editor.errorSummary(ed)}
  <div class="n-row" style="flex-wrap:wrap"><div class="n-f1" style="min-width:420px">${info}</div><div style="flex:1;min-width:420px">${Editor.photoCard(ed)}</div></div>
  <div><h2 style="font-size:var(--n-fs-lg)">Layout, kapasitas, fasilitas, dan ketentuan</h2><p class="n-muted" style="margin:4px 0 0">Fasilitas dan ketentuan penggunaan diatur per layout.</p></div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:var(--n-s4)">${d.layouts.map((l,i)=>Editor.layoutCard(ed,l,i,fixed)).join('')}</div>
  ${!fixed&&d.layouts.length<3?`<div><button class="n-btn n-btn--secondary" id="addlayout" data-act="add-layout">${ic('plus')}Tambah layout</button>${err.addlayout?`<div class="n-error-text" style="margin-top:6px">${ic('alert')}${esc(err.addlayout)}</div>`:''}</div>`:''}
  <div style="display:flex;justify-content:flex-end;gap:var(--n-s3)"><button class="n-btn n-btn--secondary" data-act="cancel-edit">Batal</button><button class="n-btn n-btn--primary" data-act="save-edit">Simpan perubahan</button></div>`;
  },

  /* ---------- foto ---------- */
  /* perkecil foto (maks. 1200 px, JPEG) agar muat di penyimpanan sementara */
  shrink(dataUrl,type){
    return new Promise(res=>{const img=new Image();img.onload=()=>{try{const m=1200,k=Math.min(1,m/Math.max(img.width,img.height));if(k===1&&type==='image/jpeg'&&dataUrl.length<400000)return res(dataUrl);const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))}catch(e){res(dataUrl)}};img.onerror=()=>res(dataUrl);img.src=dataUrl});
  },
  handleFiles(files){
    const ed=U().edit;if(!ed)return;ed.photoErr='';
    const room=4-ed.draft.photos.length;const arr=[...files];const msgs=[];const ok=[];
    arr.forEach(f=>{
      if(!/^image\/(jpeg|png)$/.test(f.type)){msgs.push(`${f.name}: format harus JPG atau PNG.`);return}
      if(f.size>2*1024*1024){msgs.push(`${f.name}: ukuran lebih dari 2 MB.`);return}
      if(ok.length>=room){if(!msgs.some(m=>m.includes('maksimal 4')))msgs.push('Maksimal 4 foto. Hapus salah satu foto untuk menambah yang baru.');return}
      ok.push(f);
    });
    if(!ok.length){ed.photoErr=msgs.join(' ');render();return}
    let pending=ok.length;
    ok.forEach(f=>{const r=new FileReader();r.onload=()=>{Editor.shrink(r.result,f.type).then(src=>{ed.draft.photos.push({id:uid('p'),src});ed.dirty=true;if(--pending===0){ed.photoErr=msgs.join(' ');render()}})};r.readAsDataURL(f)});
  },

  /* ---------- aksi (data-act) yang dipakai kedua halaman editor ---------- */
  actions:{
    'del-fac'(t){const ed=U().edit;ed.draft.layouts[+t.dataset.i].facilities.splice(+t.dataset.j,1);ed.dirty=true;render()},
    'open-pop'(t,e){e.stopPropagation();const u=U(),i=+t.dataset.i;if(u.pop&&u.pop.i===i){u.pop=null;render();return}const r=t.getBoundingClientRect();u.pop={i,text:'',sel:[],err:'',x:r.left+scrollX,y:r.bottom+scrollY+8};u.focus='pop-input';render()},
    'close-pop'(){const u=U(),i=u.pop?u.pop.i:0;u.pop=null;u.focus='addfac'+i;render()},
    'pop-sug'(t){const u=U(),f=t.dataset.f,s=u.pop.sel,k=s.indexOf(f);k<0?s.push(f):s.splice(k,1);u.focus='pop-input';u.noscroll=true;render()},
    'pop-add'(){const u=U(),ed=u.edit,pp=u.pop,lay=ed.draft.layouts[pp.i];const typed=pp.text.trim();const add=[...(typed?[typed]:[]),...pp.sel];
      if(!add.length){pp.err='Pilih fasilitas bawaan atau ketik fasilitas baru.';u.focus='pop-input';render();return}
      const dup=add.find(f=>lay.facilities.some(x=>x.toLowerCase()===f.toLowerCase()));
      if(dup){pp.err=`${dup} sudah ada di layout ${lay.name}. Gunakan nama lain atau tutup jendela ini.`;u.focus='pop-input';render();return}
      add.forEach(f=>lay.facilities.push(f));ed.dirty=true;const i=pp.i;u.pop=null;u.focus='addfac'+i;u.noscroll=true;render()},
    'add-layout'(){const ed=U().edit;ed.draft.layouts.push({id:uid('l'),name:'',cap:'',facilities:[],terms:''});ed.dirty=true;render()},
    'del-layout'(t){const ed=U().edit,i=+t.dataset.i,l=ed.draft.layouts[i];confirmDialog({title:'Hapus layout?',body:`Layout <b>${esc(l.name||'ke-'+(i+1))}</b> beserta fasilitas dan ketentuannya akan dihapus dari ${esc(ed.draft.name)}. Reservasi yang sudah dibuat tidak berubah.`,yes:'Ya, hapus',no:'Batal',danger:1,onYes:()=>{ed.draft.layouts.splice(i,1);ed.dirty=true;ed.errors=null}})},
    'pick-photo'(){$('#photo-input').click()},
    'del-photo'(t){const ed=U().edit,i=+t.dataset.i;confirmDialog({title:'Hapus foto ini?',body:'Foto akan dihapus dari tampilan Reservation Officer dan Operational Staff setelah Anda menyimpan perubahan.',yes:'Ya, hapus',no:'Batal',danger:1,onYes:()=>{ed.draft.photos.splice(i,1);ed.dirty=true;ed.photoErr=''}})},
    'main-photo'(t){const ed=U().edit,i=+t.dataset.i;const[p]=ed.draft.photos.splice(i,1);ed.draft.photos.unshift(p);ed.dirty=true;render()}
  },

  /* ---------- pengait ke runtime (dipasang halaman ke objek Page) ---------- */
  onInput(k,a,b,t){
    const u=U();
    if(k==='f'){u.edit.draft[a]=t.value;u.edit.dirty=true;clearErr(t,u.edit.errors)}
    else if(k==='l'){u.edit.draft.layouts[+a][b]=t.value;u.edit.dirty=true;clearErr(t,u.edit.errors)}
    else if(k==='pop'){u.pop.text=t.value;u.pop.err=''}
  },
  onChange(e){if(e.target.id==='photo-input'){Editor.handleFiles(e.target.files);e.target.value=''}},
  onKeydown(e){if(e.key==='Enter'&&e.target.id==='pop-input'){e.preventDefault();document.querySelector('[data-act=pop-add]').click()}},
  onEscape(){const u=U();if(u.pop){const i=u.pop.i;u.pop=null;u.focus='addfac'+i;render();return true}return false},
  onOutside(e){const u=U();if(u.pop&&!e.target.closest('#pop')){u.pop=null;render()}},
  beforeAct(e,t,act){const u=U();if(u.pop&&!e.target.closest('#pop')&&act!=='open-pop')u.pop=null},
  afterRender(){
    const u=U();if(!u.pop)return;
    const b=document.getElementById('addfac'+u.pop.i),pop=document.getElementById('pop');
    if(b&&pop){const r=b.getBoundingClientRect();const left=Math.max(16,Math.min(r.left+scrollX-8,document.documentElement.clientWidth-460));pop.style.left=left+'px';pop.style.top=(r.bottom+scrollY+8)+'px'}
  },
  isDirty(){const ed=U().edit;return !!(ed&&ed.dirty)}
};
