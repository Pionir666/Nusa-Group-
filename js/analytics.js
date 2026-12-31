/* Microsoft Clarity untuk UX testing.
   Aktif HANYA di domain production (lihat PRODUCTION_HOSTS) agar sesi HeadlessChrome,
   URL preview Vercel, file:// dan localhost tidak ikut terhitung sebagai responden.
   Isi CLARITY_ID dan PRODUCTION_HOSTS setelah deploy; selama masih "ISI_..." tidak ada yang dikirim. */
(function () {
  var CLARITY_ID = 'ISI_PROJECT_ID_CLARITY';
  var PRODUCTION_HOSTS = ['nusa-manager-pionir666.vercel.app'];
  var ok = CLARITY_ID.indexOf('ISI_') !== 0 && PRODUCTION_HOSTS.indexOf(location.hostname) !== -1;
  window.NusaAnalytics = { enabled: ok };
  if (!ok) return;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);
})();
