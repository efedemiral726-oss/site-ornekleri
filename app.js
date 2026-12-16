const projects=[
 ['eksen', 'Eksen Studio', 'Kurumsal ajans sitesi, proje galerisi ve proje talebi.', 4],
 ['rota', 'Rota CRM', 'Müşteri kaydı, teklif aşamaları ve satış grafiği.', 4],
 ['atlas', 'Atlas Akademi', 'Üye kütüphanesi, rol seçimi ve kayıtlı dersler.', 4],
 ['berber','Kuzey Berber','Saç kesimi ve bakım için saat seçimi.',1],
 ['kafe','Kumru Kahve','Dijital menü, sepet ve gel-al sipariş.',2],
 ['guzellik','Lale Güzellik','Hizmet listesi ve randevu talebi.',1],
 ['cicek','Papatya Çiçek','Buket seçimi ve kart notuyla sipariş.',2],
 ['ocakbasi','Közde Ocakbaşı','Restoran menüsü ve masa rezervasyonu.',3],
 ['spor','Demir Spor Salonu','Ders programı ve üyelik paketleri.',1]
]
const get=id=>document.getElementById(id)
const choice=get('choice'),quote=get('quote')
let index=2
function show(step){
 index=(index+step+projects.length)%projects.length
 const [dir,name]=projects[index]
 get('cover').src='img/'+dir+'-demo.jpg'
 get('cover').alt=name+' demosunu aç'
 get('featured').href=get('title').href=dir+'-demo/index.html'
 get('title').textContent=name+' →'
}
show(0)
get('prev').onclick=()=>show(-1)
get('next').onclick=()=>show(1)
for(const [dir,name,desc,category] of projects){
 const id=dir+'-demo'
 choice.add(new Option(name,id))
 const item=document.createElement('article')
 item.dataset.category=category
 item.innerHTML='<a href="'+id+'/index.html"><img width="1280" height="840" loading="lazy" src="img/'+id+'.jpg" alt=""><h3>'+name+' <span>→</span></h3></a><p>'+desc+'</p><a class="ask" href="#teklif">Benzerini iste</a>'
 item.querySelector('.ask').onclick=()=>{choice.value=id;quote.oninput()}
 get('cards').append(item)
}
if(new URLSearchParams(location.search).has('ornek'))choice.value=new URLSearchParams(location.search).get('ornek')
if(choice.selectedIndex<0)choice.selectedIndex=0
;['Tümü','Randevu ve üyelik','Sipariş','Rezervasyon','Web uygulamaları ve ajans'].forEach((label,i)=>{
 const btn=document.createElement('button')
 btn.textContent=label
 btn.setAttribute('aria-pressed',i===0)
 btn.onclick=()=>{
  for(const b of get('filter').children)b.setAttribute('aria-pressed',b===btn)
  for(const card of get('cards').children)card.hidden=!!i&&Number(card.dataset.category)!==i
 }
 get('filter').append(btn)
})
const message=()=>['Merhaba Efe,',quote.elements.business.value+' için web sitesi teklifi almak istiyorum.','Örnek: '+choice.selectedOptions[0].textContent,quote.elements.note.value].join('\n')
quote.onsubmit=e=>{
 e.preventDefault()
 get('status').textContent='Taslak açılmazsa metni kopyalayıp yukarıdaki adrese gönderebilirsiniz.'
 location.href=document.querySelector('.mail').href+'?subject='+encodeURIComponent('Web sitesi teklifi '+(choice.value?choice.selectedOptions[0].textContent:''))+'&body='+encodeURIComponent(message())
}
quote.oninput=()=>{get('fallback').hidden=true;get('status').textContent=''}
get('copy').onclick=async()=>{
 if(!quote.reportValidity())return
 try{await navigator.clipboard.writeText(message());get('status').textContent='Teklif metni kopyalandı.'}
 catch{const f=get('fallback');f.hidden=false;f.value=message();f.select();get('status').textContent='Seçili metni kopyalayabilirsiniz.'}
}
