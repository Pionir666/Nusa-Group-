/* MG04 — Detail persiapan satu reservasi. Parameter: ?id=<id reservasi> */
const Page={
  id:'monitoring',
  init(){U().tab='todo'},
  item(i){
    return `<div class="n-item"><div class="n-item__top"><span>${esc(i[0])}</span>${pill(i[1]?'Selesai':i[5],statusKind(i[1]?'Selesai':i[5]))}</div>${i[1]&&i[4]?`<span class="n-help">Selesai ${esc(i[4])}</span>`:''}${i[2]?`<div class="n-itemnote"><b>Catatan:</b> ${esc(i[2])}</div>`:''}${i[3]?`<div style="display:flex;gap:var(--n-s2)">${Array.from({length:i[3]},(_,k)=>`<div class="n-photo n-photo--tile" style="${photoStyle({art:'meeting:'+(k+1)})}" role="img" aria-label="Foto ${k+1} dari Operational Staff"></div>`).join('')}</div>`:''}</div>`;
  },
  view(){
    const r=S.data.reservations.find(x=>x.id===qs('id'));
    const back=`<a class="n-backlink" href="monitoring.html">${ic('arrowL')}Kembali ke daftar reservasi</a>`;
    if(!r)return shell('monitoring',back+alertBox('error','Reservasi tidak ditemukan','<span>Kembali ke daftar lalu pilih Lihat detail pada salah satu reservasi.</span>'));
    const p=progressOf(r),tab=U().tab;
    const todo=r.items.filter(i=>!i[1]),done=r.items.filter(i=>i[1]);
    const list=tab==='todo'?todo:done;
    return shell('monitoring',`${back}
  <div class="n-card" style="margin-bottom:var(--n-s4)"><div style="padding:var(--n-s5) var(--n-s6);display:flex;justify-content:space-between;align-items:center;gap:var(--n-s6);flex-wrap:wrap"><div><h1 style="font-size:28px">${esc(r.venue)}</h1><div class="n-muted" style="margin-top:4px">${fDate(r.start)} · ${fTime(r.start)}–${fTime(r.end)} · ${esc(r.event)} · ${esc(r.customer)}</div></div>
   <div style="width:320px"><div style="display:flex;justify-content:space-between" class="n-progresstext"><span>${p.d} dari ${p.t} item selesai</span><span class="n-muted" style="font-weight:500">${p.t-p.d} belum</span></div>${progress(p.d,p.t,'n-progress--lg')}</div>
   <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">${pill(r.status,statusKind(r.status))}${attn(r)?pill('Perlu perhatian · '+dayDiff(r.start)+' hari lagi','alert'):''}</div></div></div>
  ${r.status==='Siap Digunakan'?`<div style="margin-bottom:var(--n-s4)">${alertBox('success','Venue sudah ditandai Siap Digunakan',`<span>Ditandai oleh Operational Staff pada ${esc(r.readyAt)}. Tidak ada tindak lanjut yang diperlukan.</span>`)}</div>`:''}
  <div class="n-card"><div class="n-card__body" style="padding-top:var(--n-s2)"><div class="n-tabs" role="tablist"><button class="n-tab" role="tab" aria-selected="${tab==='todo'}" data-act="tab" data-t="todo">Belum selesai <span class="n-tab__count">${todo.length}</span></button><button class="n-tab" role="tab" aria-selected="${tab==='done'}" data-act="tab" data-t="done">Selesai <span class="n-tab__count">${done.length}</span></button></div>
  <div role="tabpanel">${list.length?list.map(Page.item).join(''):`<div class="n-empty">${ic('check')}<b>${tab==='todo'?'Semua item checklist persiapan sudah selesai.':'Belum ada item yang selesai.'}</b></div>`}</div></div></div>
  <p class="n-help" style="margin-top:var(--n-s3)">Manager hanya memantau. Status checklist diubah oleh Operational Staff.</p>`);
  },
  actions:{'tab'(t){U().tab=t.dataset.t;render()}}
};
App.mount(Page);
