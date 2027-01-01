/* Menu ganti peran di ujung kanan topbar. Dipakai halaman Manager dan Reservation Officer.
   Menambah peran baru: cukup tambah satu baris di ROLES (home = halaman awal, relatif dari root proyek). */
(function(){
  const ROLES=[
    {id:'manager',name:'Manager',code:'MG',home:'venue.html'},
    {id:'ro',name:'Reservation Officer',code:'RO',home:'reservation-officer/index.html'}
  ];
  const svg=(cls,d)=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  /* active: id peran sekarang; root: jalur ke root proyek ('' atau '../'); face: isi tombol profil */
  function html(active,root,face){
    return `<div class="n-rolemenu"><button type="button" class="n-rolemenu__btn" aria-expanded="false" aria-controls="role-panel" aria-label="Peran: ${ROLES.find(r=>r.id===active).name}. Ganti peran">${face}${svg('n-rolemenu__chev','M6 9l6 6 6-6')}</button><div class="n-rolemenu__panel" id="role-panel" hidden><p>Ganti peran</p><ul>${ROLES.map(r=>`<li><a href="${root+r.home}"${r.id===active?' aria-current="true"':''}><span class="n-rolemenu__code" aria-hidden="true">${r.code}</span>${r.name}${r.id===active?svg('n-rolemenu__check','M5 12l5 5 9-10'):''}</a></li>`).join('')}</ul></div></div>`;
  }
  const btn=()=>document.querySelector('.n-rolemenu__btn');
  function toggle(open){const b=btn();if(!b)return;b.setAttribute('aria-expanded',open);document.getElementById('role-panel').hidden=!open}
  const isOpen=()=>{const b=btn();return !!b&&b.getAttribute('aria-expanded')==='true'};
  document.addEventListener('click',e=>{
    if(e.target.closest('.n-rolemenu__btn'))toggle(!isOpen());
    else if(isOpen()&&(!e.target.closest('.n-rolemenu__panel')||e.target.closest('a')))toggle(false);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){toggle(false);btn().focus()}});
  document.addEventListener('focusin',e=>{if(isOpen()&&!e.target.closest('.n-rolemenu'))toggle(false)});
  window.RoleMenu={html};
})();
