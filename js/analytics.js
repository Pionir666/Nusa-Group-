/* Microsoft Clarity untuk UX testing.
   Aktif HANYA di domain production (lihat PRODUCTION_HOSTS) agar sesi HeadlessChrome,
   URL preview Vercel, file:// dan localhost tidak ikut terhitung sebagai responden.
   Kode responden: buka venue.html?peserta=U01. Kode disimpan selama tab terbuka dan dikirim
   sebagai custom tag "peserta", sehingga rekaman bisa difilter per responden di Clarity.
   Isi hanya kode (U01, U02, PILOT1), jangan nama. */
(function () {
  var CLARITY_ID = '1023o30s6ko-';
  var PRODUCTION_HOSTS = ['nusa-group-pionir666.vercel.app'];
  var ok = CLARITY_ID.indexOf('ISI_') !== 0 && PRODUCTION_HOSTS.indexOf(location.hostname) !== -1;
  var peserta = '';
  try {
    var q = new URLSearchParams(location.search).get('peserta') || '';
    if (/^[A-Za-z0-9-]{1,12}$/.test(q)) sessionStorage.setItem('nusa.peserta', q.toUpperCase());
    peserta = sessionStorage.getItem('nusa.peserta') || '';
  } catch (e) {}
  window.NusaAnalytics = { enabled: ok, peserta: peserta };
  if (!ok) return;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);
  if (peserta) window.clarity('set', 'peserta', peserta);
})();
