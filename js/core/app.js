/* Runtime halaman: state UI, render, dan penanganan event umum.
   Setiap halaman mendefinisikan objek Page lalu memanggil App.mount(Page).

   Page = {
     id, view(), overlay?(), afterRender?(), init?(),
     actions:{ 'nama-aksi':(el,event)=>{} },          // data-act
     onInput?(kind,a,b,el), onChange?(e), onKeydown?(e),
     onEscape?():bool, onOutside?(e), beforeAct?(e,el,act), isDirty?():bool
   } */
const App={page:null,ui:{}};
const U=()=>App.ui;
function render(){
  const P=App.page,u=U();
  $('#app').innerHTML=P.view()+(P.overlay?P.overlay():'')+overlays();
  if(P.afterRender)P.afterRender();
  if(u.focus){const el=document.getElementById(u.focus);if(el)el.focus({preventScroll:!!u.noscroll});u.focus=null;u.noscroll=false}
}
/* pindah halaman; jika ada perubahan belum disimpan, minta konfirmasi dulu */
function go(url){
  const P=App.page;
  if(P.isDirty&&P.isDirty()){
    confirmDialog({title:'Buang perubahan?',body:'Perubahan yang belum disimpan akan hilang.',yes:'Ya, buang',no:'Lanjut mengubah',danger:1,onYes:()=>{if(P.discard)P.discard();location.href=url}});return;
  }
  location.href=url;
}
App.mount=function(page){
  App.page=page;
  document.addEventListener('DOMContentLoaded',()=>{
    if(page.init)page.init();
    render();
    const f=Store.takeFlash();if(f)toast(f);
  });
};

/* aksi umum yang berlaku di semua halaman */
const CoreActions={
  'confirm-yes'(){const c=U().confirm;U().confirm=null;c.onYes&&c.onYes();render()},
  'confirm-no'(){U().confirm=null;render()},
  'close-confirm-bg'(el,e){if(e.target===el){U().confirm=null;render()}},
  'goto-field'(el,e){e.preventDefault();const f=document.getElementById(el.dataset.k);if(f){f.scrollIntoView({block:'center'});f.focus()}},
  'open-picker'(el){const i=document.getElementById(el.dataset.for);if(!i)return;i.focus();try{i.showPicker()}catch(e){}},
  'reset-demo'(el,e){e.preventDefault();Store.reset();Store.flash('Data demo dikembalikan ke awal.');location.href='venue.html'}
};

document.addEventListener('click',e=>{
  const P=App.page;
  const link=e.target.closest('a[href]');
  const t=e.target.closest('[data-act],[data-nav]');
  /* tautan antar halaman: lewat go() agar perubahan yang belum disimpan dijaga */
  const href=link&&link.getAttribute('href');
  if(link&&href&&!href.startsWith('#')&&!link.target&&!link.dataset.act){e.preventDefault();go(href);return}
  if(t&&t.dataset.nav){e.preventDefault();go(t.dataset.nav);return}
  if(!t){if(P.onOutside)P.onOutside(e);return}
  if(t.dataset.stop)return;
  const act=t.dataset.act;
  if(P.beforeAct)P.beforeAct(e,t,act);
  const fn=CoreActions[act]||(P.actions&&P.actions[act]);
  if(fn)fn(t,e);
});
document.addEventListener('input',e=>{
  const t=e.target;if(!t.dataset||!t.dataset.b)return;
  const[k,a,b]=t.dataset.b.split(':');
  if(App.page.onInput)App.page.onInput(k,a,b,t);
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.b&&t.tagName==='SELECT')t.dispatchEvent(new Event('input',{bubbles:true}));
  else if(App.page.onChange)App.page.onChange(e);
});
document.addEventListener('keydown',e=>{
  const P=App.page,u=U();
  if(e.key==='Escape'){if(u.confirm){u.confirm=null;render()}else if(P.onEscape)P.onEscape()}
  if(P.onKeydown)P.onKeydown(e);
  if(e.key==='Tab'){const m=document.querySelector('.n-modal,.n-drawer');if(m){const f=[...m.querySelectorAll('button,[href],input,select,textarea')].filter(x=>!x.disabled&&x.offsetParent!==null);if(f.length){const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}else if(!m.contains(document.activeElement)){e.preventDefault();first.focus()}}}}
});
