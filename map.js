// Örnek şehir haritası (kurgusal). drawMap(svgElement, {dark:true|false})
// Konumlar gerçek değildir; her seferinde aynı görünür (sabit rastgele sayı üreteci).
function drawMap(svg,o){
 o=o||{};const dark=!!o.dark,W=600,H=300,still=matchMedia('(prefers-reduced-motion:reduce)').matches
 let seed=11;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296
 const C=dark?{bg:'#0b1220',b1:'#131d35',b2:'#18254a',b3:'#1e2d58',road:'#25365f',main:'#34497f',park:'#0f3a33',water:'#0e2d57',txt:'#7d8db8'}
            :{bg:'#e9ece1',b1:'#dfe3d4',b2:'#d6dbc7',b3:'#cdd3bb',road:'#ffffff',main:'#fff6dc',park:'#c3dfb7',water:'#b4d6ec',txt:'#6b705f'}
 const xs=[45,125,210,295,380,462,545],ys=[34,98,160,222,272]
 const bx=[0,...xs,W],by=[0,...ys,H]
 let g=''
 // bloklar
 for(let i=0;i<bx.length-1;i++)for(let j=0;j<by.length-1;j++){
  const x0=bx[i]+(i?7:0),x1=bx[i+1]-(i<bx.length-2?7:0),y0=by[j]+(j?7:0),y1=by[j+1]-(j<by.length-2?7:0)
  if(x1-x0<12||y1-y0<12)continue
  if((i===2&&j===1)||(i===5&&j===3)){g+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="8" fill="${C.park}"/>`;for(let k=0;k<9;k++)g+=`<circle cx="${x0+8+rnd()*(x1-x0-16)}" cy="${y0+8+rnd()*(y1-y0-16)}" r="${3+rnd()*3}" fill="${dark?'#14554a':'#a9cf9b'}"/>`;continue}
  const cols=[C.b1,C.b2,C.b3],n=2+(rnd()*2|0),w=(x1-x0)/n
  for(let k=0;k<n;k++)g+=`<rect x="${x0+k*w+(k?2:0)}" y="${y0}" width="${w-(k?2:0)-(k<n-1?0:0)}" height="${y1-y0}" rx="3" fill="${cols[(rnd()*3)|0]}"/>`
 }
 // nehir (köprülerin altından geçer)
 g+=`<path d="M-10 250 C120 190 220 270 330 232 S520 150 620 205" fill="none" stroke="${C.water}" stroke-width="22" stroke-linecap="round"/>`
 // yollar
 xs.forEach((x,i)=>g+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${i===3?C.main:C.road}" stroke-width="${i===3?9:6}"/>`)
 ys.forEach((y,j)=>g+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${j===2?C.main:C.road}" stroke-width="${j===2?9:6}"/>`)
 // etiketler
 const T=(x,y,t)=>`<text x="${x}" y="${y}" fill="${C.txt}" font-size="10" font-weight="700" letter-spacing="1.5" text-anchor="middle">${t}</text>`
 g+=T(167,132,'ÇARŞI PARKI')+T(504,252,'SAHİL')+T(88,15,'MERKEZ')
 // rotalar: [xs indeksi, ys indeksi]
 const R=[{c:'#22c55e',n:'Kurye 1',p:[[0,1],[3,1],[3,3],[6,3]],t:13},{c:'#f43f5e',n:'Kurye 2',p:[[1,0],[1,2],[4,2],[4,4]],t:16},{c:'#a78bfa',n:'Kurye 3',p:[[6,0],[6,2],[5,2],[5,4]],t:11}]
 console.assert(R.every(r=>r.p.every(([a,b])=>a>=0&&a<xs.length&&b>=0&&b<ys.length)),'rota noktası harita dışında')
 R.forEach((r,k)=>{
  const d=r.p.map(([a,b],i)=>(i?'L':'M')+xs[a]+' '+ys[b]).join(' '),e=r.p[r.p.length-1],s0=r.p[0]
  g+=`<path d="${d}" fill="none" stroke="${r.c}" stroke-opacity=".28" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${r.c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 8"/>`
  g+=`<rect x="${xs[s0[0]]-6}" y="${ys[s0[1]]-6}" width="12" height="12" rx="3" fill="${dark?'#e2e8f0':'#171717'}"/>`
  g+=`<circle cx="${xs[e[0]]}" cy="${ys[e[1]]}" r="6" fill="${r.c}" stroke="${dark?'#0b1220':'#fff'}" stroke-width="2.5"/>`
  if(!still)g+=`<circle cx="${xs[e[0]]}" cy="${ys[e[1]]}" r="6" fill="none" stroke="${r.c}" stroke-width="2"><animate attributeName="r" values="6;20" dur="2s" begin="${k*.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2s" begin="${k*.6}s" repeatCount="indefinite"/></circle>`
  const mid=r.p[1]
  g+=`<g>${still?`<g transform="translate(${xs[mid[0]]} ${ys[mid[1]]})">`:`<g><animateMotion dur="${r.t}s" repeatCount="indefinite" path="${d}"/>`}<circle r="13" fill="${r.c}" opacity=".25"/><circle r="7" fill="${r.c}" stroke="${dark?'#0b1220':'#fff'}" stroke-width="2.5"/></g></g>`
 })
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`)
 svg.innerHTML=`<rect width="${W}" height="${H}" fill="${C.bg}"/>`+g
 return R
}
document.querySelectorAll('svg[data-map]').forEach(s=>drawMap(s,{dark:s.dataset.map==='dark'}))
