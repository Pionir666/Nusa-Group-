/* Penyimpanan data demo antar halaman (sessionStorage).
   Data tetap ada selama tab yang sama terbuka; "Reset data demo" mengembalikan data awal. */
const Store=(()=>{
  const KD='nusa.mgr.data.v1',KF='nusa.mgr.flash',KP='nusa.mgr.pref.';
  const ss=()=>{try{return window.sessionStorage}catch(e){return null}};
  return{
    load(){try{const raw=ss()&&ss().getItem(KD);if(raw)return JSON.parse(raw)}catch(e){}return buildData()},
    /* true bila tersimpan; false bila penyimpanan penuh atau tidak tersedia */
    save(){try{ss().setItem(KD,JSON.stringify(S.data));return true}catch(e){return false}},
    reset(){try{const s=ss();if(s){Object.keys(s).filter(k=>k.indexOf('nusa.mgr.')===0).forEach(k=>s.removeItem(k))}}catch(e){}S.data=buildData()},
    flash(msg){try{ss().setItem(KF,msg)}catch(e){}},
    takeFlash(){try{const m=ss().getItem(KF);ss().removeItem(KF);return m}catch(e){return null}},
    pref(k,def){try{const v=ss().getItem(KP+k);return v?JSON.parse(v):def}catch(e){return def}},
    setPref(k,v){try{ss().setItem(KP+k,JSON.stringify(v))}catch(e){}}
  };
})();
const S={data:Store.load()};
