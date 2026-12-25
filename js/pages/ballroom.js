/* MG02 — Konfigurasi Ballroom (A, B, Grand Ballroom). Parameter: ?c=A|B|G (default G) */
const Page={
  id:'ballroom',
  init(){Page.cid=['A','B','G'].includes(qs('c'))?qs('c'):'G';Editor.start('config',Page.cid)},
  relation(){
    return `<aside class="n-card" style="width:380px;flex:none;position:sticky;top:88px"><div class="n-card__head"><div><h3>Relasi area dan ketersediaan</h3><p>Diatur sistem, tidak dapat diubah</p></div>${ic('lock')}</div><div class="n-card__body">
   <div><div class="n-areas"><div class="n-area">Area A<small>Ballroom A</small></div><div class="n-area">Area B<small>Ballroom B</small></div></div><div class="n-areabridge">Grand Ballroom = Area A + Area B</div></div>
   <div class="n-note" style="background:var(--n-warning-100);border-color:var(--n-warning-300);color:var(--n-warning-700)"><b style="color:inherit">Jika Grand Ballroom dipesan,</b> Area A dan Area B tidak tersedia pada waktu yang berbenturan.</div>
   <div class="n-note" style="background:var(--n-success-100);border-color:var(--n-success-300);color:var(--n-success-700)"><b style="color:inherit">Jika Grand Ballroom tidak dipesan,</b> Ballroom A dan B dapat disewa bersamaan oleh pelanggan berbeda.</div></div></aside>`;
  },
  view(){
    const ed=U().edit,cid=Page.cid;
    const cards=S.data.configs.map(c=>`<button class="n-configcard" data-act="pick-config" data-id="${c.id}" aria-pressed="${c.id===cid}">${thumb(c)}<div class="n-f1"><h3>${esc(c.name)}</h3><span class="n-cell-sub">${c.area} · ${c.layouts.length} layout · ${rp(c.price)}</span></div></button>`).join('');
    return shell('ballroom',pagehead('Konfigurasi Ballroom','Kelola tiga pilihan penyewaan Ballroom dan lihat hubungan ketersediaannya.')+
    `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--n-s4);margin-bottom:var(--n-s5)">${cards}</div>
    <div style="display:flex;gap:var(--n-s5);align-items:flex-start"><div class="n-f1 n-stack" style="gap:var(--n-s5)"><h2 style="font-size:var(--n-fs-lg)">${esc(ed.draft.name)}</h2>${Editor.body(ed,false)}</div>${Page.relation()}</div>`);
  },
  overlay:Editor.overlay,
  afterRender:Editor.afterRender,
  isDirty:Editor.isDirty,
  discard(){U().edit.dirty=false},
  actions:Object.assign({},Editor.actions,{
    'pick-config'(t){if(t.dataset.id!==Page.cid)go('ballroom.html?c='+t.dataset.id)},
    'cancel-edit'(){
      const reset=()=>{Editor.start('config',Page.cid);render()};
      if(U().edit.dirty)confirmDialog({title:'Buang perubahan?',body:'Perubahan yang belum disimpan akan hilang.',yes:'Ya, buang',no:'Lanjut mengubah',danger:1,onYes:reset});
      else reset();
    },
    'save-edit'(){
      const u=U(),ed=u.edit,d=ed.draft;
      ed.errors=Editor.validate(Object.assign({},d,{kind:'config'}));
      if(ed.errors.list.length){u.focus='err-summary';render();return}
      Editor.apply(ed);Editor.start('config',Page.cid);
      window.scrollTo(0,0);toast(`${esc(d.name)} berhasil diperbarui. Perubahan berlaku untuk reservasi baru.`);
    }
  }),
  onInput:Editor.onInput,onChange:Editor.onChange,onKeydown:Editor.onKeydown,onEscape:Editor.onEscape,onOutside:Editor.onOutside,beforeAct:Editor.beforeAct
};
App.mount(Page);
