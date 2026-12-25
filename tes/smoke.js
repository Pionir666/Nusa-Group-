const { chromium } = require('playwright');const {url}=require('./helpers');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});p.on('requestfailed',r=>errs.push('REQFAIL '+r.url()));
for(const f of ['venue.html','venue-ubah.html?id=mr2','ballroom.html','penutupan.html','monitoring.html','monitoring-detail.html?id=r1']){await p.goto(url(f));await p.waitForTimeout(300);console.log(f,(await p.locator('h1').first().innerText()).trim())}
await p.screenshot({path:'/tmp/smoke.png'});console.log(errs.join('\n')||'no errors');await b.close()})();
