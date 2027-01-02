/* Uji menu ganti peran: Manager <-> Reservation Officer */
const { chromium } = require('playwright');const {url}=require('./helpers');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:800}});let f=0;const errs=[];
p.on('pageerror',e=>errs.push(e.message));
const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)f++};
const open=()=>p.click('.n-rolemenu__btn'),vis=()=>p.isVisible('#role-panel');
for(const h of ['venue.html','venue-ubah.html?id=mr2','ballroom.html','penutupan.html','monitoring.html','monitoring-detail.html?id=r1']){
  await p.goto(url(h));await open();ok('Manager '+h+': menu terbuka, Manager aktif',await vis()&&(await p.innerText('#role-panel [aria-current]')).includes('Manager'));
  await p.click('#role-panel a:has-text("Reservation Officer")');await p.waitForURL(/reservation-officer\/index\.html/);ok('  pindah ke Pencarian Venue',(await p.innerText('h1')).includes('Pencarian Venue'))}
for(const h of ['index.html','ballroom.html?v=0','venue.html?v=0&l=Theater','venue-ubah.html?r=0','daftar-reservasi.html','reservasi-detail.html?r=0','monitoring.html','monitoring-detail.html']){
  await p.goto(url('reservation-officer/'+h));await open();ok('RO '+h+': menu terbuka, RO aktif',await vis()&&(await p.innerText('#role-panel [aria-current]')).includes('Reservation Officer'));
  await p.click('#role-panel a:has-text("Manager")');await p.waitForURL(u=>!u.href.includes('reservation-officer')&&u.href.includes('venue.html'));ok('  pindah ke Venue Manager',(await p.innerText('h1')).trim()==='Venue')}
await p.goto(url('venue.html'));await open();await p.keyboard.press('Escape');ok('Esc menutup dan fokus kembali',!(await vis())&&await p.evaluate(()=>document.activeElement.className==='n-rolemenu__btn'));
await open();await p.click('h1');ok('klik di luar menutup',!(await vis()));
await p.focus('.n-rolemenu__btn');await p.keyboard.press('Enter');await p.keyboard.press('Tab');await p.keyboard.press('Tab');await p.keyboard.press('Enter');await p.waitForURL(/reservation-officer/);ok('bisa dipakai lewat keyboard',true);
await p.goto(url('venue-ubah.html?id=mr2'));await p.locator('input').nth(1).fill('4500000');await open();await p.click('#role-panel a:has-text("Reservation Officer")');ok('perubahan belum disimpan: konfirmasi muncul',await p.isVisible('text=Buang perubahan?'));
await p.click('[data-act=confirm-yes]');await p.waitForURL(/reservation-officer/);ok('  Ya, buang lalu pindah',true);
/* alur RO tetap jalan setelah dipindah folder */
await p.click('text=Lihat Detail >> nth=0');await p.click('text=Reservasikan Sementara >> nth=0');await p.fill('#n','Uji');await p.fill('#k','0812');await p.fill('#j','Seminar');await p.fill('#p','100');await p.fill('#d','2026-11-13');await p.fill('#a','09:00');await p.fill('#b','12:00');await p.fill('#bt','2026-11-12T09:00');await p.click('#ok');ok('RO: buat reservasi',await p.isVisible('text=Reservasi Berhasil Dibuat'));
await p.click('text=Kembali ke Pencarian Venue');await p.click('#n1');ok('RO: reservasi baru tampil di daftar',await p.isVisible('td:has-text("Uji")'));
console.log(errs.join('\n')||'tidak ada error');console.log('FAILS '+f);await b.close();process.exit(f?1:0)})();
