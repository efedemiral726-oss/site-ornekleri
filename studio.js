(()=>{
const el=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const bar=document.createElement('div')
bar.id='reading'
document.body.append(bar)
function progress(){bar.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'}
addEventListener('scroll',progress,{passive:true})
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  if(motion.matches&&e.boundingClientRect.top>0)e.target.classList.add('appear3')
  reveal.unobserve(e.target)
 }),{threshold:.08})
 all('main section:not(.hero) h2,.plan,.svc,article.card,.areas figure,.about figure,.cat-side figure,#cards article,.cols article,.photo-wide').forEach(n=>reveal.observe(n))
}
function tools(anchor,html){
 const div=document.createElement('div')
 div.className='tools'
 div.innerHTML=html+'<output aria-live="polite"></output>'
 el(anchor).after(div)
 return [div.firstElementChild,div.lastElementChild]
}
if(el('.berber .photo')){
 const photo=el('.photo img'),photos=[photo,...all('#strip img')].map(i=>[i.src,i.alt])
 let current=0
 el('.photo').insertAdjacentHTML('beforeend','<div class="photo-nav"><button aria-label="Önceki fotoğraf">←</button><button aria-label="Sonraki fotoğraf">→</button></div>')
 all('.photo-nav button').forEach((b,i)=>b.onclick=()=>{
  current=(current+(i?1:-1)+photos.length)%photos.length
  ;[photo.src,photo.alt]=photos[current]
  if(motion.matches)photo.animate([{opacity:.3,scale:1.04},{opacity:1,scale:1}],{duration:460})
 })
}
if(el('.cicek #grid')){
 const [select]=tools('#filters','<select aria-label="Buketleri sırala"><option value="0">Önerilen sıralama</option><option value="1">Önce düşük fiyat</option><option value="-1">Önce yüksek fiyat</option></select>')
 const cards=all('#grid .card')
 const price=c=>Number(c.querySelector('.price').textContent.replace(/\D/g,''))
 select.onchange=()=>[...cards].sort((a,b)=>(price(a)-price(b))*Number(select.value)).forEach(c=>el('#grid').append(c))
}
if(el('.guzellik #grid')){
 const [sel,out]=tools('#filters','<select aria-label="Hizmet süresi"><option value="999">Tüm süreler</option><option value="30">En fazla 30 dakika</option><option value="60">En fazla 1 saat</option><option value="90">En fazla 90 dakika</option></select>')
 const filter=()=>{
  const items=all('#grid .svc')
  items.forEach(c=>c.hidden=parseInt(c.querySelector('.meta span:last-child').textContent)>+sel.value)
  const n=items.filter(x=>!x.hidden).length
  out.textContent=n?n+' hizmet':'Bu sürede hizmet yok. Süreyi artırın.'
 }
 sel.onchange=filter
 new MutationObserver(filter).observe(el('#grid'),{childList:true})
 filter()
}
if(el('.kafe #items,.ocakbasi .cats')){
 const cafe=!!el('.kafe')
 const [input,out]=tools(cafe?'#tabs':'.cats','<input type="search" placeholder="'+(cafe?'Bu kategoride ara':'Menüde ara')+'" aria-label="Menüde ara">')
 const clean=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').trim()
 function search(){
  const q=clean(input.value),items=all('.items .item')
  items.forEach(c=>c.hidden=!clean(c.textContent).includes(q))
  all('.cat').forEach(c=>c.hidden=!c.querySelector('.item:not([hidden])'))
  const n=items.filter(c=>!c.hidden).length
  out.textContent=q?(n?n+' sonuç':'Sonuç bulunamadı. Başka bir kelime deneyin.'):''
 }
 input.oninput=search
 el(cafe?'#tabs':'.cats').addEventListener('click',()=>{input.value='';search()})
}
if(el('#featured')){
 const phone=el('#phone')
 const update=()=>{
  phone.src=el('#cover').getAttribute('src').replace('.jpg','-mobile.jpg')
  if(motion.matches)for(const im of [phone,el('#cover')])im.animate([{opacity:.4,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:360})
 }
 new MutationObserver(update).observe(el('#cover'),{attributes:true,attributeFilter:['src']})
 update()
}
})()
