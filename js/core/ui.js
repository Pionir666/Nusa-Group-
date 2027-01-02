/* Komponen tampilan bersama (mengembalikan string HTML) */
function pill(t,k){return `<span class="n-pill n-pill--${k}">${esc(t)}</span>`}
function statusKind(s){return{Confirmed:'info',Persiapan:'warning','Siap Digunakan':'success',Tentative:'warning','Sedang Dikerjakan':'warning','Belum Dikerjakan':'neutral',Selesai:'success'}[s]||'neutral'}
function photoStyle(p){if(p.src)return `background-image:url('${p.src}')`;const[k,v]=p.art.split(':');return `background-image:${nusaArt(k,+v)}`}
function thumb(o){const p=o.photos&&o.photos[0];return p?`<div class="n-photo n-photo--thumb" style="${photoStyle(p)}" role="img" aria-label="Foto ${esc(o.name)}"></div>`:`<div class="n-photo n-photo--thumb n-photo--empty">Belum<br>ada foto</div>`}
function progress(done,total,cls){const pct=total?Math.round(done/total*100):0;return `<div class="n-progress ${cls||''} ${done===total&&total?'n-progress--done':''}" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${pct}%"></i></div>`}
function field(id,label,inner,o){o=o||{};return `<div class="n-field ${o.err?'is-invalid':''}">${label?`<label class="n-label" for="${id}">${label}${o.opt?' <span class="n-opt">(opsional)</span>':''}</label>`:''}${inner}${o.help&&!o.err?`<div class="n-help">${o.help}</div>`:''}${o.err?`<div class="n-error-text" id="${id}-err">${ic('alert')}<span>${esc(o.err)}</span></div>`:''}</div>`}
/* isian tanggal/jam: bisa diketik, atau dipilih lewat tombol ikon di kanan */
function pickField(type,id,label,bind,val,o){o=o||{};const nm=type==='date'?'kalender':'pilihan jam';return field(id,label,`<div class="n-affix n-pick"><input type="${type}" class="n-input ${o.err||o.bad?'is-invalid':''}" id="${id}" data-b="${bind}" value="${esc(val)}"><button type="button" class="n-affix__btn" data-act="open-picker" data-for="${id}" aria-label="Buka ${nm} untuk ${esc(label.toLowerCase())}" title="Buka ${nm}">${ic(type==='date'?'cal':'clock')}</button></div>`,{err:o.err})}
function alertBox(kind,title,body,extra){const icn=kind==='error'||kind==='warning'?'alert':kind==='success'?'check':'info';return `<div class="n-alert n-alert--${kind}" ${kind==='error'?'role="alert" tabindex="-1" id="err-summary"':''}>${ic(icn)}<div style="flex:1"><span class="n-alert__title">${title}</span>${body||''}</div>${extra||''}</div>`}

/* kerangka halaman: topbar + konten + kaki */
const NAV=[['venue','Venue','venue.html'],['ballroom','Konfigurasi Ballroom','ballroom.html'],['penutupan','Penutupan Venue','penutupan.html'],['monitoring','Monitoring Persiapan','monitoring.html']];
function topbar(a){return `<header class="n-topbar"><a class="n-brand" href="venue.html">NUSA GROUP</a><nav class="n-nav" aria-label="Menu Manager">${NAV.map(n=>`<a href="${n[2]}" data-label="${n[1]}" ${a===n[0]?'aria-current="page"':''}>${n[1]}</a>`).join('')}</nav><div class="n-role">${RoleMenu.html('manager','','<span class="n-rolemenu__label">Manager</span><span class="n-avatar" aria-hidden="true">MG</span>')}</div></header>`}
function shell(a,body){return `${topbar(a)}<main class="n-page" id="main">${body}</main><div class="n-footer">Prototype Manager · data demo · hari ini diatur ${DEMO_NOW.getDate()} ${MON[DEMO_NOW.getMonth()]} ${DEMO_NOW.getFullYear()} · <a href="#" data-act="reset-demo">Reset data demo</a></div>`}
function pagehead(title,sub,actions){return `<div class="n-pagehead"><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div><div class="n-pagehead__actions">${actions||''}</div></div>`}

/* dialog konfirmasi dan toast (dipakai semua halaman) */
function overlays(){
  const u=U();let h='';
  if(u.confirm){const c=u.confirm;h+=`<div class="n-scrim" data-act="close-confirm-bg"><div class="n-modal n-modal--sm" role="alertdialog" aria-modal="true" aria-labelledby="cf-t" data-stop="1"><div class="n-modal__head"><div><h2 id="cf-t">${c.title}</h2></div></div><div class="n-modal__body"><div>${c.body}</div></div><div class="n-modal__foot"><button class="n-btn n-btn--secondary" data-act="confirm-no" id="cf-no">${c.no}</button><button class="n-btn ${c.danger?'n-btn--danger':'n-btn--primary'}" data-act="confirm-yes">${c.yes}</button></div></div></div>`}
  if(u.toast)h+=`<div class="n-toastwrap" aria-live="polite"><div class="n-toast">${ic('check')}${u.toast}</div></div>`;
  return h;
}
function confirmDialog(o){U().confirm=o;U().focus='cf-no';render()}
function toast(msg){U().toast=msg;render();clearTimeout(toast.t);toast.t=setTimeout(()=>{U().toast=null;render()},3600)}

/* hapus pesan error pada isian yang sedang diperbaiki tanpa render ulang (caret tetap) */
function clearErr(el,er,ctx){
  if(!el||!el.id)return;const key=el.id;
  const rm=k=>{if(er&&er.map&&er.map[k]){delete er.map[k];er.list=er.list.filter(x=>x.key!==k)}
    const n=document.getElementById(k);if(n){n.classList.remove('is-invalid');n.removeAttribute('aria-invalid');const f=n.closest('.n-field');if(f){f.classList.remove('is-invalid');const e=f.querySelector('.n-error-text');if(e)e.remove()}}};
  rm(key);
  if(ctx&&ctx.close){const f=ctx.close;
    if(['c-sd','c-st','c-ed','c-et'].includes(key)&&er&&er.map&&er.map['c-ed']&&/setelah/.test(er.map['c-ed']))rm('c-ed');
    if(f.conflicts&&['c-venue','c-sd','c-st','c-ed','c-et'].includes(key)){f.conflicts=null;const a=document.querySelector('.n-modal #err-summary');if(a)a.remove();['c-sd','c-ed'].forEach(k=>{const n=document.getElementById(k);n&&n.classList.remove('is-invalid')})}}
  if(er&&er.list&&!er.list.length){const a=document.querySelector('#err-summary');if(a&&!a.querySelector('.n-conflict'))a.remove()}
  else if(er&&er.list){const a=document.querySelector('#err-summary ul');const t=document.querySelector('#err-summary .n-alert__title');if(a&&t&&!t.closest('.n-conflict')){a.innerHTML=er.list.map(x=>`<li><a href="#" data-act="goto-field" data-k="${x.key}">${esc(x.label)}</a>: ${esc(x.msg)}</li>`).join('');t.textContent=er.list.length+' isian belum lengkap'}}
}
