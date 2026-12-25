/* MG01 — Ubah venue (halaman penuh). Parameter: ?id=<id venue> */
const Page={
  id:'venue',
  init(){Page.vid=qs('id');Page.ed=Editor.start('venue',Page.vid)},
  view(){
    const ed=U().edit;
    if(!ed)return shell('venue',`<a class="n-backlink" href="venue.html">${ic('arrowL')}Kembali ke daftar venue</a>`+alertBox('error','Venue tidak ditemukan','<span>Kembali ke daftar venue lalu pilih Ubah pada salah satu baris.</span>'));
    const name=esc(S.data.venues.find(x=>x.id===ed.id).name);
    return shell('venue',`<nav class="n-breadcrumb" aria-label="Breadcrumb"><a href="venue.html">Venue</a>${ic('chevR')}<span aria-current="page">Ubah ${name}</span></nav>
    ${pagehead('Ubah '+name,'',`<button class="n-btn n-btn--secondary" data-act="cancel-edit">Batal</button><button class="n-btn n-btn--primary" data-act="save-edit">Simpan perubahan</button>`)}
    <div class="n-stack" style="gap:var(--n-s5)">${Editor.body(ed,!!ed.draft.fixed)}</div>`);
  },
  overlay:Editor.overlay,
  afterRender:Editor.afterRender,
  isDirty:Editor.isDirty,
  discard(){U().edit.dirty=false},
  actions:Object.assign({},Editor.actions,{
    'cancel-edit'(){go('venue.html')},
    'save-edit'(){
      const u=U(),ed=u.edit,d=ed.draft;
      ed.errors=Editor.validate(Object.assign({},d,{kind:'venue'}));
      if(ed.errors.list.length){u.focus='err-summary';render();return}
      const saved=Editor.apply(ed);ed.dirty=false;
      Store.flash(`${esc(d.name)} berhasil diperbarui. Perubahan berlaku untuk reservasi baru.`+(saved?'':' Penyimpanan sementara penuh, foto besar mungkin tidak terbawa ke halaman lain.'));
      location.href='venue.html';
    }
  }),
  onInput:Editor.onInput,onChange:Editor.onChange,onKeydown:Editor.onKeydown,onEscape:Editor.onEscape,onOutside:Editor.onOutside,beforeAct:Editor.beforeAct
};
App.mount(Page);
