/* MG04 — Monitoring persiapan: daftar reservasi terkonfirmasi, filter, peringatan mendekati waktu */
const Page={
  id:'monitoring',
  init(){U().mf=Store.pref('mf',{venue:'',date:'',status:''})},
  rows(){
    const f=U().mf;
    const base=S.data.reservations.filter(r=>['Confirmed','Persiapan','Siap Digunakan'].includes(r.status));
    const out=base.filter(r=>(!f.venue||r.venue===f.venue)&&(!f.date||r.start.slice(0,10)===f.date)&&(!f.status||r.status===f.status));
    out.sort((a,b)=>(attn(b)-attn(a))||a.start.localeCompare(b.start));
    return{base,out,f};
  },
  view(){
    const{base,out,f}=Page.rows();const n=base.filter(attn).length;
    const rows=out.length?out.map(r=>{const p=progressOf(r),dd=dayDiff(r.start);return `<tr class="${attn(r)?'is-attn':''}"><td class="n-cell-strong">${esc(r.venue)}<span class="n-cell-sub">${esc(r.customer)}</span></td><td>${fDate(r.start)}</td><td>${fTime(r.start)}–${fTime(r.end)}</td><td>${esc(r.event)}</td><td><div style="display:flex;flex-wrap:wrap;gap:6px">${pill(r.status,statusKind(r.status))}${attn(r)?pill('Perlu perhatian · '+dd+' hari lagi','alert'):''}</div></td><td><div class="n-progresstext">${p.d}/${p.t} item</div>${progress(p.d,p.t,'n-progress--sm')}</td><td class="n-right"><div class="n-actions"><a class="n-btn n-btn--secondary n-btn--sm" href="monitoring-detail.html?id=${r.id}">Lihat detail</a></div></td></tr>`}).join(''):`<tr><td colspan="7"><div class="n-empty">${ic('info')}<b>Tidak ada reservasi yang sesuai filter</b><span>Ubah atau atur ulang filter untuk melihat reservasi lain.</span><button class="n-btn n-btn--secondary n-btn--sm" data-act="reset-filter">Atur ulang</button></div></td></tr>`;
    return shell('monitoring',pagehead('Monitoring Persiapan','Pantau kesiapan seluruh reservasi yang sudah dikonfirmasi.')+
    (n?`<div style="margin-bottom:var(--n-s4)">${alertBox('warning',`${n} reservasi mendekati waktu penggunaan dan belum Siap Digunakan`,'<span>Reservasi ini ditampilkan paling atas pada daftar.</span>')}</div>`:'')+
    `<div class="n-card" style="margin-bottom:var(--n-s4)"><div style="padding:var(--n-s4) var(--n-s5);display:flex;gap:var(--n-s4);align-items:flex-end;flex-wrap:wrap">
   <div style="width:220px">${field('mf-venue','Venue',`<select class="n-select" id="mf-venue" data-b="mf:venue"><option value="">Semua venue</option>${MONITOR_VENUES.map(v=>`<option ${f.venue===v?'selected':''}>${esc(v)}</option>`).join('')}</select>`)}</div>
   <div style="width:200px">${field('mf-date','Tanggal penggunaan',`<input type="date" class="n-input" id="mf-date" data-b="mf:date" value="${esc(f.date)}">`)}</div>
   <div style="width:200px">${field('mf-status','Status persiapan',`<select class="n-select" id="mf-status" data-b="mf:status"><option value="">Semua status</option>${['Confirmed','Persiapan','Siap Digunakan'].map(v=>`<option ${f.status===v?'selected':''}>${v}</option>`).join('')}</select>`)}</div>
   <button class="n-btn n-btn--secondary" data-act="reset-filter">Atur ulang</button></div></div>
  <div class="n-tablewrap"><table class="n-table"><thead><tr><th>Venue</th><th>Tanggal</th><th>Waktu</th><th>Jenis acara</th><th style="width:250px">Status persiapan</th><th style="width:130px">Progres</th><th class="n-right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>`);
  },
  actions:{'reset-filter'(){U().mf={venue:'',date:'',status:''};Store.setPref('mf',U().mf);render()}},
  onInput(k,a,b,t){if(k==='mf'){const u=U();u.mf[a]=t.value;Store.setPref('mf',u.mf);u.focus=t.id;u.noscroll=true;render()}}
};
App.mount(Page);
