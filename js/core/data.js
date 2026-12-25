/* Data demo — diambil dari SRS Nusa Group. Isian deskripsi, catatan, dan jam selesai adalah contoh. */
const DEMO_NOW=new Date('2026-12-28T09:00:00');
/* Saran di popover Tambah fasilitas: hanya fasilitas yang ada di SRS. Manager tetap bisa mengetik fasilitas lain. */
const COMMON_FACILITIES=['Panggung','Panggung besar','Area panggung','Sound system','Proyektor','Layar presentasi','Kursi','Kursi permanen','Meja','Meja bundar','Meja rapat','AC','Wi-Fi','Sumber listrik','Pencahayaan area'];
function L(name,cap,fac,terms){return{id:uid('l'),name,cap,facilities:fac.slice(),terms}}
function P(kind,v){return[{id:uid('p'),art:kind+':'+v}]}
function buildData(){
  return{
    venues:[
      {id:'aud',name:'Auditorium',desc:'Auditorium dengan kursi permanen dan panggung, cocok untuk seminar dan presentasi besar.',price:15000000,fixed:true,art:'auditorium',
       photos:P('auditorium',0),layouts:[L('Theater (tetap)',350,['Panggung','Kursi permanen','Sound system','Proyektor','AC'],'Kursi permanen; layout tidak dapat diubah.')]},
      {id:'mr1',name:'Meeting Room 1',desc:'Ruang rapat kecil dengan layar presentasi dan Wi-Fi untuk rapat internal.',price:2500000,art:'meeting',
       photos:P('meeting',0),layouts:[L('Boardroom',24,['Meja rapat','Kursi','Layar presentasi','Wi-Fi','AC'],'Meja disusun sebagai satu meja rapat besar.'),L('U-Shape',20,['Meja rapat','Kursi','Layar presentasi','Wi-Fi','AC'],'Meja disusun membentuk huruf U.')]},
      {id:'mr2',name:'Meeting Room 2',desc:'Ruang rapat sedang dengan layar presentasi dan Wi-Fi untuk rapat tim dan pelatihan kecil.',price:4000000,art:'meeting',
       photos:P('meeting',1),layouts:[L('Boardroom',40,['Meja rapat','Kursi','Layar presentasi','Wi-Fi','AC'],'Meja disusun sebagai satu meja rapat besar.'),L('U-Shape',32,['Meja rapat','Kursi','Layar presentasi','Wi-Fi','AC'],'Meja disusun membentuk huruf U.')]},
      {id:'og',name:'Outdoor Garden',desc:'Taman terbuka untuk acara pernikahan dan pesta kebun.',price:14000000,art:'garden',photos:[],
       layouts:[L('Theater',300,['Area panggung','Kursi','Sound system','Sumber listrik','Pencahayaan area'],'Kursi berjajar menghadap panggung. Penggunaan mengikuti ketentuan cuaca dan keselamatan area terbuka.'),L('Banquet',200,['Area panggung','Meja bundar','Kursi','Sound system','Sumber listrik','Pencahayaan area'],'Meja bundar disusun pada area taman. Penggunaan mengikuti ketentuan cuaca dan keselamatan area terbuka.')]}
    ],
    configs:[
      {id:'A',name:'Ballroom A',area:'Area A',price:12000000,art:'ballroom',photos:P('ballroom',0),layouts:[
        L('Theater',220,['Panggung','Sound system','Proyektor','Kursi','AC'],'Kursi berjajar menghadap panggung tanpa meja peserta.'),
        L('Classroom',140,['Panggung','Sound system','Proyektor','Meja','Kursi','AC'],'Meja dan kursi berjajar menghadap panggung.'),
        L('Banquet',120,['Panggung','Sound system','Meja bundar','Kursi','AC'],'Peserta duduk mengelilingi meja bundar.')]},
      {id:'B',name:'Ballroom B',area:'Area B',price:10000000,art:'ballroom',photos:P('ballroom',1),layouts:[
        L('Theater',180,['Panggung','Sound system','Proyektor','Kursi','AC'],'Kursi berjajar menghadap panggung tanpa meja peserta.'),
        L('Classroom',110,['Panggung','Sound system','Proyektor','Meja','Kursi','AC'],'Meja dan kursi berjajar menghadap panggung.'),
        L('Banquet',100,['Panggung','Sound system','Meja bundar','Kursi','AC'],'Peserta duduk mengelilingi meja bundar.')]},
      {id:'G',name:'Grand Ballroom (A + B)',short:'Grand Ballroom',area:'Area A + B',price:20000000,art:'ballroom',photos:[],layouts:[
        L('Theater',400,['Panggung besar','Sound system','Proyektor','Kursi','AC'],'Menggunakan Ballroom A dan B sebagai satu ruang tanpa sekat.'),
        L('Classroom',250,['Panggung besar','Sound system','Proyektor','Meja','Kursi','AC'],'Menggunakan Ballroom A dan B sebagai satu ruang tanpa sekat.'),
        L('Banquet',220,['Panggung besar','Sound system','Meja bundar','Kursi','AC'],'Menggunakan Ballroom A dan B sebagai satu ruang tanpa sekat.')]}
    ],
    closures:[
      {id:'c1',venue:'Meeting Room 1',start:'2027-01-10T08:00',end:'2027-01-11T17:00',reason:'Perawatan AC'},
      {id:'c2',venue:'Ballroom B',start:'2027-01-14T08:00',end:'2027-01-15T17:00',reason:'Perawatan panggung'},
      {id:'c3',venue:'Outdoor Garden',start:'2027-01-20T08:00',end:'2027-01-21T17:00',reason:'Penataan taman'}
    ],
    reservations:[
      {id:'r1',venue:'Ballroom A',event:'Seminar',customer:'PT Maju Bersama',status:'Persiapan',start:'2026-12-30T09:00',end:'2026-12-30T15:00',
       items:[['Pemeriksaan instalasi listrik',1,'Aman, kapasitas daya cukup.',0,'26 Des, 16.30'],['Pembersihan lantai',1,'',0,'26 Des, 17.15'],['Penataan meja registrasi',1,'',0,'26 Des, 17.40'],['Pengecekan pintu darurat',1,'Semua pintu bebas hambatan.',1,'26 Des, 18.00'],
              ['Penataan kursi layout Theater',0,'Menunggu kursi tambahan dari gudang.',2,'','Sedang Dikerjakan'],['Pemeriksaan panggung',0,'Menunggu pemeriksaan teknisi.',0,'','Sedang Dikerjakan'],['Pemasangan proyektor',0,'',0,'','Belum Dikerjakan'],['Pengecekan sound system',0,'',0,'','Belum Dikerjakan'],['Pengecekan AC',0,'',0,'','Belum Dikerjakan'],['Pembersihan ruangan',0,'',0,'','Belum Dikerjakan']]},
      {id:'r2',venue:'Meeting Room 2',event:'Rapat',customer:'CV Sinar Jaya',status:'Confirmed',start:'2026-12-31T10:00',end:'2026-12-31T12:00',
       items:[['Penataan meja rapat Boardroom',0,'',0,'','Belum Dikerjakan'],['Pemasangan layar presentasi',0,'',0,'','Belum Dikerjakan'],['Pengecekan Wi-Fi',0,'',0,'','Belum Dikerjakan'],['Pengecekan AC',0,'',0,'','Belum Dikerjakan'],['Penyiapan kursi',0,'',0,'','Belum Dikerjakan'],['Pembersihan ruangan',0,'',0,'','Belum Dikerjakan']]},
      {id:'r3',venue:'Auditorium',event:'Seminar',customer:'Universitas Nusantara',status:'Siap Digunakan',start:'2027-01-02T13:00',end:'2027-01-02T17:00',readyAt:'27 Des 2026, 15.30',
       items:[['Pemeriksaan panggung',1,'',0,'26 Des, 10.00'],['Pengecekan proyektor',1,'',0,'26 Des, 10.30'],['Pengecekan sound system',1,'Sound system berfungsi baik.',0,'26 Des, 11.00'],['Pengecekan AC',1,'',0,'26 Des, 13.00'],['Pembersihan kursi',1,'',0,'27 Des, 09.00'],['Pembersihan lantai',1,'',0,'27 Des, 10.00'],['Pengecekan pintu darurat',1,'',0,'27 Des, 13.00'],['Penataan meja registrasi',1,'',1,'27 Des, 15.00']]},
      {id:'r4',venue:'Grand Ballroom (A + B)',event:'Pernikahan',customer:'Keluarga Hartono',status:'Persiapan',start:'2027-01-05T09:00',end:'2027-01-05T16:00',
       items:[['Pembukaan sekat Ballroom A dan B',1,'',0,'27 Des, 09.00'],['Pemeriksaan panggung besar',1,'',0,'27 Des, 10.00'],['Penataan meja bundar',1,'',0,'27 Des, 13.00'],['Pengecekan sound system',1,'',0,'27 Des, 14.00'],['Pengecekan proyektor',1,'',0,'27 Des, 15.00'],['Pengecekan AC',1,'',0,'27 Des, 16.00'],['Pembersihan lantai',1,'',0,'27 Des, 17.00'],
              ['Dekorasi pelaminan',0,'Menunggu vendor dekorasi.',1,'','Sedang Dikerjakan'],['Penataan kursi',0,'',0,'','Belum Dikerjakan'],['Pengecekan pencahayaan',0,'',0,'','Belum Dikerjakan'],['Penyiapan area registrasi',0,'',0,'','Belum Dikerjakan'],['Pembersihan ruangan',0,'',0,'','Belum Dikerjakan']]},
      {id:'r5',venue:'Outdoor Garden',event:'Pernikahan',customer:'Keluarga Prasetyo',status:'Confirmed',start:'2027-01-12T16:00',end:'2027-01-12T21:00',
       items:['Penataan area panggung','Penataan meja bundar','Pengecekan sound system','Pemasangan pencahayaan area','Pengecekan sumber listrik','Pemangkasan taman','Pembersihan area','Penyiapan tenda cadangan','Pengecekan toilet'].map(n=>[n,0,'',0,'','Belum Dikerjakan'])},
      {id:'r6',venue:'Ballroom A',event:'Rapat',customer:'PT Karya Mandiri',status:'Tentative',start:'2027-01-06T08:00',end:'2027-01-06T12:00',items:[]}
    ]
  };
}
const ALL_VENUES=['Ballroom A','Ballroom B','Seluruh Ballroom (A + B)','Auditorium','Meeting Room 1','Meeting Room 2','Outdoor Garden'];
const MONITOR_VENUES=['Ballroom A','Ballroom B','Grand Ballroom (A + B)','Auditorium','Meeting Room 1','Meeting Room 2','Outdoor Garden'];
const UNITS={'Ballroom A':['A'],'Ballroom B':['B'],'Grand Ballroom (A + B)':['A','B'],'Seluruh Ballroom (A + B)':['A','B']};
const unitsOf=v=>UNITS[v]||[v];
const ACTIVE=['Tentative','Confirmed','Persiapan','Siap Digunakan','Sedang Digunakan'];
