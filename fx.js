// Sepete uçan nokta: "+" düğmesine basılınca sepet çubuğuna doğru gider.
document.head.insertAdjacentHTML('beforeend','<style>.fly{position:fixed;width:18px;height:18px;margin:-9px;border-radius:50%;background:var(--caramel,#c8873a);z-index:99;pointer-events:none;transition:transform .6s cubic-bezier(.5,-.25,.75,.45),opacity .6s}</style>')
document.addEventListener('click',e=>{
 const b=e.target.closest('button.add'),bar=document.getElementById('cartbar')
 if(!b||!bar||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const r=b.getBoundingClientRect(),q=bar.getBoundingClientRect()
 const x=r.left+r.width/2,y=r.top+r.height/2
 const dot=document.createElement('i');dot.className='fly';dot.style.left=x+'px';dot.style.top=y+'px';document.body.append(dot)
 requestAnimationFrame(()=>{dot.style.transform='translate('+(q.left+36-x)+'px,'+(q.top+q.height/2-y)+'px) scale(.35)';dot.style.opacity='.25'})
 setTimeout(()=>{dot.remove();bar.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:260})},620)
})

// Bölümler kaydırınca yumuşakça belirir. JS kapalıysa veya "hareketi azalt" açıksa her şey zaten görünür.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
 document.head.insertAdjacentHTML('beforeend','<style>.rv{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}.rv.rv-in{opacity:1;transform:none}</style>')
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rv-in');io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -4% 0px"})
 document.querySelectorAll('main > section, body > section').forEach((s,i)=>{if(i>0){s.classList.add('rv');io.observe(s)}})
}

// ---- premium katman: ilerleme çubuğu, kart ışığı + eğilme, mıknatıslı düğme, sayı sayma ----
(()=>{
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches
 const st=document.createElement('style')
 st.textContent='#fxbar{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,var(--fx1,#ffb547),var(--fx2,#ff5a8a));z-index:99999;pointer-events:none}.fxs{position:relative}.fxs:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),#ffffff2e,transparent 65%)}.fxs:hover:after{opacity:1}'
 document.head.appendChild(st)
 const bar=document.createElement('div');bar.id='fxbar';document.body.appendChild(bar)
 const upd=()=>{const h=document.documentElement;bar.style.transform='scaleX('+(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+')'}
 addEventListener('scroll',upd,{passive:true});upd()
 if(fine&&!rm){
  document.querySelectorAll('article,.card,.plan,.tile,figure,li[class]').forEach(el=>{
   if(el.offsetWidth<140||el.offsetHeight<90||el.closest('nav,header,footer,dialog,form'))return
   if(getComputedStyle(el).position==='static')el.classList.add('fxs');else el.classList.add('fxs')
   el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
    el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')
    el.style.transform='perspective(900px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*6)+'deg)'})
   el.addEventListener('pointerleave',()=>el.style.transform='')
  })
  document.querySelectorAll('a.btn,button.btn,.cta,a[class*=btn],button[class*=btn]').forEach(b=>{
   b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'})
   b.addEventListener('pointerleave',()=>b.style.transform='')
  })
 }
 // hero'daki "7 gün", "8 branş" gibi sayılar yukarı sayar
 if(!rm)document.querySelectorAll('.hero *').forEach(el=>{
  if(el.children.length)return
  const m=el.textContent.trim().match(/^(\d{1,4})(\s\D.*|[+%]?)$/);if(!m||el.textContent.includes(':'))return
  const to=+m[1],tail=m[2],t0=performance.now()
  const f=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+tail;if(k<1)requestAnimationFrame(f)}
  requestAnimationFrame(f)
 })
})()
