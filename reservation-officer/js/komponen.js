/* Komponen reusable: chip, info, inp, checks */
const chip = (s, d) => `<span class="chip ${d ? 'dk' : ''} ${/Tidak Tersedia|CANCELLED|Cancelled/.test(s) ? 'red' : /TENTATIVE|Tentative|Persiapan|Sedang/.test(s) ? 'yel' : /Belum/.test(s) ? 'gry' : ''}">${s}</span>`, info = (k, v) => `<p><span class="m">${k}</span><br><b>${v}</b></p>`;
const inp = (l, id, v, t = 'text', x = '') => `<label>${l}<input id="${id}" type="${t}" value="${esc(v)}" ${x}></label>`;
const checks = (a, on) => a.map(f => `<label><input type="checkbox" class="cb" value="${f}" ${on.includes(f) ? 'checked' : ''}>${f}</label>`).join('');

