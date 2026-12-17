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
