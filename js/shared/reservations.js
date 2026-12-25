/* Aturan reservasi yang dipakai halaman Monitoring dan Penutupan */
function progressOf(r){const t=r.items.length;const d=r.items.filter(i=>i[1]).length;return{d,t}}
/* mendekati waktu penggunaan: 3 hari atau kurang dan belum Siap Digunakan */
function attn(r){return r.status!=='Siap Digunakan'&&dayDiff(r.start)<=3&&dayDiff(r.start)>=0}
