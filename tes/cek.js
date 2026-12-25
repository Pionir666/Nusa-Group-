// cek sederhana: semua file yang dipanggil halaman HTML harus ada
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
for (const f of fs.readdirSync(root).filter(x => x.endsWith('.html')))
  for (const [, ref] of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g))
    if (!fs.existsSync(path.join(root, ref))) throw new Error(f + ': ' + ref + ' tidak ada');
console.log('OK');
