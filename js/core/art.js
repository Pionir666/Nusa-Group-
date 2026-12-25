/* Ilustrasi placeholder venue (SVG data URI) — pengganti foto asli */
function nusaArt(kind, v){
  v=v||0;
  const W=320,H=220;
  const pal=[['#EAD9B5','#C99A4B','#7A5A2A'],['#CFE3E8','#5E9BAA','#1F5663'],['#E7DEEF','#9A86B5','#4B3A66']][v%3];
  let body='';
  if(kind==='ballroom'){
    body=`<rect width="${W}" height="${H}" fill="${pal[0]}"/><rect y="150" width="${W}" height="70" fill="${pal[2]}" opacity=".35"/>
    <rect x="120" y="22" width="80" height="6" fill="${pal[2]}"/><g fill="${pal[1]}"><circle cx="160" cy="48" r="16"/><circle cx="120" cy="40" r="9"/><circle cx="200" cy="40" r="9"/></g>
    <g fill="#fff" opacity=".9"><circle cx="70" cy="150" r="22"/><circle cx="160" cy="165" r="26"/><circle cx="250" cy="150" r="22"/></g>
    <g fill="${pal[2]}"><circle cx="40" cy="158" r="6"/><circle cx="100" cy="158" r="6"/><circle cx="130" cy="178" r="6"/><circle cx="190" cy="178" r="6"/><circle cx="220" cy="158" r="6"/><circle cx="280" cy="158" r="6"/></g>
    <rect x="95" y="84" width="130" height="18" rx="3" fill="${pal[2]}" opacity=".55"/>`;
  }else if(kind==='auditorium'){
    body=`<rect width="${W}" height="${H}" fill="${pal[2]}"/><rect x="70" y="30" width="180" height="78" rx="4" fill="#F4F4F0"/><rect x="40" y="108" width="240" height="12" fill="${pal[1]}"/>`+
    [0,1,2,3,4].map(r=>`<g fill="${pal[1]}" opacity="${0.95-r*.1}">`+Array.from({length:11},(_,i)=>`<rect x="${28+i*24-r*0}" y="${132+r*17}" width="18" height="12" rx="4"/>`).join('')+`</g>`).join('');
  }else if(kind==='meeting'){
    body=`<rect width="${W}" height="${H}" fill="${pal[0]}"/><rect x="60" y="28" width="200" height="70" rx="4" fill="#fff"/><rect x="66" y="34" width="188" height="58" fill="${pal[1]}" opacity=".35"/>
    <rect x="50" y="125" width="220" height="46" rx="8" fill="${pal[2]}"/>`+Array.from({length:6},(_,i)=>`<rect x="${64+i*34}" y="${i%2?176:108}" width="22" height="14" rx="5" fill="${pal[1]}"/>`).join('');
  }else if(kind==='garden'){
    body=`<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F2"/><stop offset="1" stop-color="#EAF6EE"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s)"/><rect y="130" width="${W}" height="90" fill="#7FB07A"/>
    <g fill="#3E7A4C"><circle cx="50" cy="105" r="34"/><circle cx="270" cy="100" r="38"/><circle cx="160" cy="112" r="26"/></g><g fill="#6B4A2B"><rect x="47" y="130" width="6" height="26"/><rect x="267" y="130" width="6" height="30"/></g>
    <path d="M10 60 Q160 100 310 60" stroke="#6B4A2B" fill="none" stroke-width="2"/><g fill="#F3C969"><circle cx="60" cy="76" r="5"/><circle cx="110" cy="86" r="5"/><circle cx="160" cy="90" r="5"/><circle cx="210" cy="86" r="5"/><circle cx="260" cy="76" r="5"/></g>
    <rect x="110" y="158" width="100" height="36" rx="6" fill="#fff" opacity=".85"/>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
  return "url('data:image/svg+xml;utf8,"+encodeURIComponent(svg).replace(/'/g,'%27')+"')";
}
