/* Fungsi bantu umum: format teks, tanggal, rupiah, dan DOM */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const MON=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const fDate=iso=>{const d=new Date(iso);return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()};
const fTime=iso=>iso.slice(11,16).replace(':','.');
/* selisih hari dari "hari ini" demo (DEMO_NOW di data.js) */
const dayDiff=iso=>{const a=new Date(DEMO_NOW.getFullYear(),DEMO_NOW.getMonth(),DEMO_NOW.getDate());const d=new Date(iso);const b=new Date(d.getFullYear(),d.getMonth(),d.getDate());return Math.round((b-a)/864e5)};
const clone=o=>JSON.parse(JSON.stringify(o));
const $=s=>document.querySelector(s);
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const qs=k=>new URLSearchParams(location.search).get(k);
