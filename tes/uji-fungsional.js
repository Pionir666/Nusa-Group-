/* Uji fungsional otomatis (Playwright). Jalankan: node tes/uji-fungsional.js */
const { chromium } = require('playwright');const fs=require('fs');const {url}=require('./helpers');
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
 const at=async f=>{await p.goto(url(f));await p.waitForTimeout(250)};
 const here=()=>p.url().split('/').pop();
 await at('venue.html');await p.evaluate(()=>sessionStorage.clear());await at('venue.html');
 // ---- MG01 daftar
 ok(await p.locator('tbody tr').count()===5,'TC-01 daftar 5 venue');
 ok(await p.locator('tr',{hasText:'Ballroom'}).first().locator('text=Lihat').count()===1,'TC-01 Ballroom hanya tombol Lihat');
 await p.click('[data-act=open-ballroom]');await p.waitForTimeout(200);
 ok(await p.locator('.n-drawer').count()===1&&(await p.locator('.n-drawer').innerText()).includes('Grand Ballroom'),'TC-02 panel ringkasan Ballroom');
 await p.keyboard.press('Escape');await p.waitForTimeout(100);ok(await p.locator('.n-drawer').count()===0,'TC-02 Esc menutup panel');
 await p.click('[data-act=open-ballroom]');await p.click('.n-drawer >> text=Buka Konfigurasi Ballroom');await p.waitForTimeout(250);
 ok(here()==='ballroom.html','TC-02 tombol menuju Konfigurasi Ballroom');
 // ---- MG01 ubah
 await at('venue.html');await p.click('a[aria-label="Ubah Meeting Room 2"]');await p.waitForTimeout(250);
 ok(here()==='venue-ubah.html?id=mr2','navigasi ke halaman Ubah');
 await p.fill('#f-price','');await p.fill('#lc0-cap','');await p.click('.n-pagehead [data-act=save-edit]');await p.waitForTimeout(150);
 ok((await p.locator('#err-summary').innerText()).includes('2 isian belum lengkap'),'TC-03 ringkasan 2 error');
 ok((await p.evaluate(()=>document.activeElement.id))==='err-summary','TC-03 fokus ke ringkasan');
 await p.fill('#f-price','4.000.000');await p.click('.n-pagehead [data-act=save-edit]');await p.waitForTimeout(150);
 ok((await p.locator('#err-summary').innerText()).includes('tanpa titik'),'TC-04 harga bertitik ditolak');
 await p.fill('#f-price','5000000');await p.waitForTimeout(80);
 ok((await p.locator('#err-summary').innerText()).includes('1 isian')&&await p.locator('#f-price.is-invalid').count()===0,'TC-05 error turun saat diperbaiki');
 await p.fill('#lc0-cap','40');await p.waitForTimeout(80);ok(await p.locator('#err-summary').count()===0,'TC-05 ringkasan hilang');
 await p.fill('#f-price','4500000');
 await p.click('#addfac0');await p.waitForTimeout(200);ok(await p.locator('#pop').count()===1,'popover terbuka');
 await p.fill('#pop-input','Wi-Fi');await p.click('[data-act=pop-add]');await p.waitForTimeout(120);
 ok((await p.locator('#pop').innerText()).includes('sudah ada'),'TC-07 duplikat ditolak');
 await p.fill('#pop-input','Whiteboard');await p.click('.n-chip--suggest >> text=Proyektor');await p.click('[data-act=pop-add]');await p.waitForTimeout(120);
 ok(await p.locator('.n-layoutcard >> nth=0').locator('text=Whiteboard').count()===1&&await p.locator('.n-layoutcard >> nth=0').locator('.n-chip >> text=Proyektor').count()===1,'TC-06 fasilitas tambah di Layout 1');
 ok(await p.locator('.n-layoutcard >> nth=1').locator('text=Whiteboard').count()===0,'TC-06 Layout 2 tidak berubah');
 fs.writeFileSync('/tmp/ok.png',Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64'));
 fs.writeFileSync('/tmp/bad.gif',Buffer.from('R0lGODlhAQABAAAAACw=','base64'));fs.writeFileSync('/tmp/big.png',Buffer.concat([Buffer.from('89504e47','hex'),Buffer.alloc(2.5*1024*1024)]));
 await p.setInputFiles('#photo-input','/tmp/bad.gif');await p.waitForTimeout(150);ok((await p.locator('[role=alert]').allInnerTexts()).join().includes('JPG atau PNG'),'TC-08 gif ditolak');
 await p.setInputFiles('#photo-input','/tmp/big.png');await p.waitForTimeout(150);ok((await p.locator('[role=alert]').allInnerTexts()).join().includes('2 MB'),'TC-09 file besar ditolak');
 await p.setInputFiles('#photo-input','/tmp/ok.png');await p.waitForTimeout(400);ok(await p.locator('.n-gallery__thumb').count()===2&&await p.locator('.n-gallery__thumb[aria-pressed=true]').getAttribute('data-i')==='1','foto ke-2 masuk dan langsung terpilih');
 const tg=()=>p.locator('.n-gallery').evaluate(e=>e.offsetHeight);const t2=await tg();await p.setInputFiles('#photo-input',Array(5).fill('/tmp/ok.png'));await p.waitForTimeout(600);
 ok(await p.locator('.n-gallery__thumb').count()===6&&await p.locator('#upload-btn').count()===0&&(await p.locator('.n-error-text').innerText()).includes('1 foto tidak ditambahkan'),'TC-10 maks 6 foto, kelebihannya diberi tahu');
 ok(Math.abs(await tg()-t2)<=1&&new Set(await p.locator('.n-gallery__thumb').evaluateAll(a=>a.map(x=>x.offsetTop))).size===1,'TC-10 thumbnail satu baris, tinggi kartu tetap');
 await p.click('#foto2');await p.click('[data-act=main-photo]');await p.waitForTimeout(100);ok((await p.locator('.n-gallery__view').innerText()).includes('Foto utama')&&await p.locator('[data-act=main-photo]').count()===0,'jadikan foto utama');
 await p.click('#foto2');
 await p.click('[data-act=del-photo][data-i="2"]');await p.waitForTimeout(120);ok(await p.locator('[role=alertdialog]').count()===1,'TC-11 konfirmasi hapus foto');
 await p.click('[data-act=confirm-yes]');await p.waitForTimeout(120);ok(await p.locator('.n-gallery__thumb').count()===5,'TC-11 foto terhapus');
 await p.click('[data-act=del-layout][data-i="1"]');await p.click('[data-act=confirm-yes]');await p.waitForTimeout(120);
 ok(await p.locator('.n-layoutcard').count()===1&&await p.locator('[data-act=del-layout]').count()===0,'TC-12 hapus layout; layout terakhir tidak bisa dihapus');
 // dirty guard: klik menu lain
 await p.click('.n-nav >> text=Penutupan Venue');await p.waitForTimeout(150);
 ok(await p.locator('[role=alertdialog]').count()===1&&here()==='venue-ubah.html?id=mr2','jaga perubahan: dialog muncul saat pindah halaman');
 await p.click('[data-act=confirm-no]');await p.waitForTimeout(100);ok(here()==='venue-ubah.html?id=mr2','Lanjut mengubah: tetap di halaman');
 await p.click('.n-pagehead [data-act=save-edit]');await p.waitForTimeout(400);
 ok(here()==='venue.html','TC-13 kembali ke daftar setelah simpan');
 ok((await p.locator('.n-toast').innerText()).includes('berlaku untuk reservasi baru'),'TC-13 toast tersimpan (lintas halaman)');
 ok((await p.locator('tr',{hasText:'Meeting Room 2'}).innerText()).includes('Rp4.500.000'),'TC-13 harga baru di daftar');
 await p.reload();await p.waitForTimeout(250);ok((await p.locator('tr',{hasText:'Meeting Room 2'}).innerText()).includes('Rp4.500.000'),'data bertahan setelah muat ulang (sessionStorage)');
 // auditorium & batal
 await p.click('a[aria-label="Ubah Auditorium"]');await p.waitForTimeout(200);
 ok(await p.locator('#lc0-name[readonly]').count()===1&&await p.locator('[data-act=add-layout]').count()===0,'TC-14 Auditorium layout tetap');
 await p.fill('#f-desc','x');await p.click('.n-pagehead [data-act=cancel-edit]');await p.waitForTimeout(120);ok(await p.locator('[role=alertdialog]').count()===1,'TC-15 konfirmasi buang perubahan');
 await p.click('[data-act=confirm-yes]');await p.waitForTimeout(300);ok(here()==='venue.html','TC-15 Ya, buang kembali ke daftar');
 // ---- MG02
 await at('ballroom.html');
 ok((await p.locator('.n-configcard[aria-pressed=true]').innerText()).includes('Grand'),'TC-16 default Grand Ballroom');
 await p.click('.n-configcard >> nth=0');await p.waitForTimeout(250);ok(here()==='ballroom.html?c=A','TC-16 pilih Ballroom A');
 ok(await p.locator('#lc0-cap').inputValue()==='220','TC-16 Theater A = 220');
 await p.fill('#f-price','');await p.click('[data-act=save-edit] >> nth=-1');await p.waitForTimeout(150);ok(await p.locator('#err-summary').count()===1,'TC-17 validasi harga');
 await p.fill('#f-price','12500000');await p.click('[data-act=save-edit] >> nth=-1');await p.waitForTimeout(200);
 ok((await p.locator('.n-configcard >> nth=0').innerText()).includes('Rp12.500.000'),'TC-17 harga A di kartu');
 await p.fill('#f-price','13000000');await p.click('.n-configcard >> nth=1');await p.waitForTimeout(150);
 ok(await p.locator('[role=alertdialog]').count()===1&&here()==='ballroom.html?c=A','pindah konfigurasi saat berubah: konfirmasi');
 await p.click('[data-act=confirm-yes]');await p.waitForTimeout(300);ok(here()==='ballroom.html?c=B','Ya, buang pindah ke Ballroom B');
 // ---- MG03
 await at('penutupan.html');
 await p.click('[data-act=add-closure]');const dmp=()=>p.locator('#impact').innerText();ok((await dmp()).includes('Lengkapi venue, tanggal mulai, jam mulai'),'dampak belum diperiksa saat isian kosong');await p.click('[data-act=save-closure]');await p.waitForTimeout(120);
 ok((await p.locator('#err-summary').innerText()).includes('6 isian belum lengkap'),'TC-18 validasi popup kosong');
 await p.selectOption('#c-venue','Ballroom A');await p.fill('#c-sd','2027-01-10');await p.fill('#c-st','08:00');await p.fill('#c-ed','2027-01-11');await p.fill('#c-et','17:00');ok((await dmp()).includes('Memeriksa'),'dampak: sedang memeriksa');await p.fill('#c-reason','Perawatan panggung');await p.waitForTimeout(600);ok((await dmp()).includes('2 reservasi aktif berbenturan'),'dampak: bentrok terlihat sebelum disimpan');ok(await p.isEnabled('#c-venue')&&(await p.locator('#c-venue-help').innerText()).includes('Grand Ballroom (A + B) ikut tertutup'),'dropdown venue tetap aktif dan dampaknya dijelaskan');await p.click('[data-for=c-sd]');ok(await p.evaluate(()=>document.activeElement.id)==='c-sd','ikon kalender membuka isian tanggal');await p.keyboard.press('Escape');if(!await p.locator('.n-modal').count())ok(false,'Esc menutup form, bukan hanya kalender');
 ok(await p.locator('#err-summary').count()===0,'error hilang saat diperbaiki');
 const imp=await p.locator('.n-modal').innerText();ok(imp.includes('Tidak tersedia')&&imp.includes('Tetap tersedia'),'TC-19 dampak penutupan');
 await p.click('[data-act=save-closure]');await p.waitForTimeout(150);
 const t=await p.locator('#err-summary').innerText();ok(t.includes('2 reservasi aktif')&&t.includes('Grand Ballroom')&&t.includes('Tentative'),'TC-20 bentrok 2 reservasi');
 ok(await p.locator('#c-sd.is-invalid').count()===1,'TC-20 tanggal ditandai');
 await p.fill('#c-sd','2027-01-12');await p.fill('#c-ed','2027-01-13');await p.waitForTimeout(600);ok((await dmp()).includes('Tidak ada reservasi yang berbenturan'),'dampak: aman setelah tanggal diubah');ok(await p.locator('.n-conflict').count()===0,'TC-21 bentrok hilang saat tanggal diubah');
 await p.click('[data-act=save-closure]');await p.waitForTimeout(250);ok(await p.locator('tr',{hasText:'Perawatan panggung'}).count()>=1,'TC-21 periode tersimpan');
 await p.goto(url('monitoring.html'));await p.goto(url('penutupan.html'));await p.waitForTimeout(250);ok(await p.locator('tr',{hasText:'Perawatan panggung'}).count()>=1,'periode bertahan setelah pindah halaman');
 await p.locator('tr',{hasText:'Meeting Room 1'}).locator('[data-act=edit-closure]').click();await p.waitForTimeout(120);
 await p.fill('#c-ed','2027-01-15');await p.fill('#c-et','07:00');await p.click('[data-act=save-closure]');await p.waitForTimeout(120);
 ok((await p.locator('.n-modal').innerText()).includes('harus setelah waktu mulai'),'TC-22 selesai harus setelah mulai');
 await p.keyboard.press('Escape');await p.waitForTimeout(100);ok(await p.locator('.n-modal').count()===0,'Esc menutup pop-up');
 await p.locator('tr',{hasText:'Penataan taman'}).locator('[data-act=del-closure]').click();await p.waitForTimeout(120);await p.click('[data-act=confirm-yes]');await p.waitForTimeout(150);
 ok(await p.locator('tr',{hasText:'Penataan taman'}).count()===0,'TC-23 periode dihapus');
 // ---- MG04
 await at('monitoring.html');
 ok((await p.locator('.n-alert--warning').innerText()).includes('2 reservasi mendekati'),'TC-24 banner 2 reservasi');
 ok(await p.locator('tbody tr').count()===5,'TC-25 5 reservasi terkonfirmasi');
 ok((await p.locator('tbody tr >> nth=0').innerText()).includes('Ballroom A'),'TC-24 urutan teratas');
 await p.selectOption('#mf-status','Siap Digunakan');await p.waitForTimeout(120);ok(await p.locator('tbody tr').count()===1,'TC-26 filter status');
 await p.selectOption('#mf-status','');await p.selectOption('#mf-venue','Meeting Room 1');await p.waitForTimeout(120);ok(await p.locator('.n-empty').count()===1,'TC-27 empty state');
 await p.reload();await p.waitForTimeout(250);ok(await p.locator('#mf-venue').inputValue()==='Meeting Room 1','filter bertahan setelah muat ulang');
 await p.click('[data-act=reset-filter] >> nth=-1');await p.waitForTimeout(120);ok(await p.locator('tbody tr').count()===5,'TC-27 atur ulang');
 await p.locator('tr',{hasText:'Ballroom A'}).locator('text=Lihat detail').click();await p.waitForTimeout(250);ok(here()==='monitoring-detail.html?id=r1','buka detail');
 ok((await p.locator('.n-tab >> nth=0').innerText()).includes('6'),'TC-28 belum selesai 6');
 await p.click('.n-tab >> nth=1');await p.waitForTimeout(100);ok((await p.locator('.n-tab >> nth=1').innerText()).includes('4'),'TC-28 selesai 4');
 await p.click('text=Kembali ke daftar reservasi');await p.waitForTimeout(250);ok(here()==='monitoring.html','kembali ke daftar');
 await p.locator('tr',{hasText:'Auditorium'}).locator('text=Lihat detail').click();await p.waitForTimeout(250);
 ok((await p.locator('.n-alert--success').innerText()).includes('Siap Digunakan'),'TC-29 banner Siap Digunakan');
 await at('monitoring-detail.html?id=zzz');ok((await p.locator('[role=alert]').innerText()).includes('tidak ditemukan'),'id tidak dikenal: pesan tidak ditemukan');
 // foto Manager tampil di Reservation Officer (tab yang sama)
 await at('venue-ubah.html?id=mr2');const f0=await p.locator('.n-gallery__thumb').count();await p.setInputFiles('#photo-input','/tmp/ok.png');await p.waitForTimeout(400);await p.click('.n-pagehead [data-act=save-edit]');await p.waitForTimeout(300);
 await p.route('**/commons.wikimedia.org/**',r=>r.abort());await at('reservation-officer/ballroom.html?v=6');ok(f0>0&&await p.locator('.galeri .strip button').count()===f0+1,'RO: foto unggahan Manager tampil di detail venue');
 await p.click('.galeri .strip button >> nth=-1');ok((await p.locator('#gb img').getAttribute('src')).startsWith('data:image/jpeg'),'RO: foto dipilih tampil besar');await at('monitoring.html');
 // reset
 await p.click('[data-act=reset-demo]');await p.waitForTimeout(350);
 ok(here()==='venue.html'&&(await p.locator('tr',{hasText:'Meeting Room 2'}).innerText()).includes('Rp4.000.000'),'Reset data demo mengembalikan data awal');
 console.log(errs.join('\n')||'no console errors');console.log('FAILS',fails);
 await b.close();process.exit(fails?1:0);
})();
