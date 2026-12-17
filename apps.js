const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
function esc(s){let d=document.createElement('div');d.textContent=s;return d.innerHTML}
const dlg=$('dialog')
function modal(title,body){
 $('#detail').innerHTML='<h2 id="dt">'+esc(title)+'</h2>'+body
 if(!dlg.open)dlg.showModal()
}
$('#close').onclick=()=>dlg.close()
for(const d of all('.sculpt,.art'))for(let i=0;i<14;i++)d.insertAdjacentHTML('beforeend','<i style="--i:'+i+'"></i>')
function activate(b){for(let el of b.parentElement.children){el.classList.toggle('on',b===el);el.setAttribute('aria-pressed',el===b)}}
const codeOk=s=>/^\d{4}$/.test(s)
console.assert(codeOk('1234')&&!codeOk('12a4')&&!codeOk('123'),'kod kontrolü hatalı')
function otp(i){
 const box=all('.otp input')
 box[0].focus()
 box.forEach((b,n)=>{
  b.oninput=()=>{b.value=b.value.replace(/\D/g,'');if(b.value&&box[n+1])box[n+1].focus()
   const v=box.map(x=>x.value).join('')
   if(codeOk(v)){$('.otp').classList.add('ok');$('#otpm').textContent='✓ Doğrulandı';setTimeout(()=>{$('#role').selectedIndex=1;render();read(i)},800)}}
  b.onkeydown=e=>{if(e.key==='Backspace'&&!b.value&&box[n-1])box[n-1].focus()}
 })
}
if($('#mode'))$('#mode').onclick=e=>{const d=document.body.classList.toggle('dark');e.currentTarget.setAttribute('aria-checked',d);e.currentTarget.firstChild.textContent=d?'☾':'☀'}
if($('#library')){
 const data=[
 ['İlk prototip','Ders',0,'Kâğıda üç ekran çiz. İlk ekrana bir ürün, ikincisine ayrıntılar, sonuncuya sepet ekle. Geçişleri oklarla bağla ve bir arkadaşından ürünü bulup sepete eklemesini iste. Nerede takıldığını not al.'],
 ['Renk ve kontrast','Rehber',0,'Arka plan ve yazı rengini seç. Arayüzü gri tonlarda da incele. Bir hata için renk değişiminin yanında neyin yanlış olduğunu söyleyen kısa bir açıklama kullan.'],
 ['Tasarım sistemleri','Ders',1,'Tek bir düğme bileşeni oluştur. Normal, odaklanmış ve devre dışı durumları tanımla. Renk, boşluk ve köşe değerlerini ortak değişkenlerle yönet.'],
 ['Mobil navigasyon','Rehber',0,'En sık kullanılan işlemleri listele. Her biri için kullanıcıya anlamlı bir isim ver. Menüyü tek elle dene ve geri dönüşün kolay olduğunu kontrol et.'],
 ['Tipografi atölyesi','Ders',1,'Aynı metni iki farklı satır uzunluğuyla dene. Başlık, alt başlık ve paragraf için tutarlı boyutlar belirle. Türkçe harflerin görüntülenmesini kontrol et.'],
 ['Yayın kontrolü','Rehber',0,'Mobil taşmaları, klavye sırasını, görsel alternatiflerini ve form uyarılarını dene. Boş sayfa ve bağlantı hatalarını kontrol et.']]
 const saved=new Set(),done=new Set(),colors=['#5743c8','#136d68','#c14d32','#4b5796','#862e72','#2c6987']
 let type='Tümü',tab='all'
 function read(i){
  const [name,t,plus,txt]=data[i]
  if(plus&&!$('#role').selectedIndex){modal('Plus içeriği','<p>Bu kaynak Plus üyelerine açık. Demo üyeliğini değiştirerek içeriği inceleyebilirsin.</p><p>Demo doğrulaması: herhangi 4 rakam gir.</p><div class="otp"><input inputmode="numeric" maxlength="1" aria-label="Kod 1"><input inputmode="numeric" maxlength="1" aria-label="Kod 2"><input inputmode="numeric" maxlength="1" aria-label="Kod 3"><input inputmode="numeric" maxlength="1" aria-label="Kod 4"></div><p id="otpm" role="status"></p>');otp(i);return}
  modal(name,'<p>'+esc(txt)+'</p><button class="action" id="finish">Okumayı bitir</button>');$('#finish').onclick=()=>{done.add(i);dlg.close();render()}
 }
 function render(){
  $('#publish').hidden=$('#role').selectedIndex!==2
  $('[data-tab=saved]').textContent='Kaydettiklerim'+(saved.size?' ('+saved.size+')':'')
  $('#heading').textContent=tab==='all'?'Kaynaklar':'Kaydettiklerim'
  $('#library').innerHTML=data.map(([n,t,p],i)=>{
   if((tab==='saved'&&!saved.has(i))||(type!=='Tümü'&&t!==type)||!n.toLocaleLowerCase('tr').includes($('#q').value.toLocaleLowerCase('tr')))return ''
   return '<article><div class="poster" style="--bg:'+colors[i%6]+'">'+t+(p?' · Plus':'')+'<button data-save="'+i+'" aria-label="'+(saved.has(i)?'Kaydı kaldır':'Kaydet')+'" aria-pressed="'+saved.has(i)+'">'+(saved.has(i)?'★':'☆')+'</button></div><h3>'+esc(n)+(done.has(i)?' ✓':'')+'</h3><button data-open="'+i+'">'+(p&&!$('#role').selectedIndex?'Erişimi incele':'Kaynağı aç')+' →</button></article>'
  }).join('')||'<p>Kaynak bulunamadı. Filtreleri değiştir veya yıldızla bir kaynak kaydet.</p>'
  $('#progress').innerHTML='<span>'+done.size+' / '+data.length+' kaynak tamamlandı</span><i><b style="width:'+done.size/data.length*100+'%"></b></i>';console.assert(done.size<=data.length,'ilerleme hatalı')
  all('[data-open]').forEach(b=>b.onclick=()=>read(+b.dataset.open))
  all('[data-save]').forEach(b=>b.onclick=()=>{let i=+b.dataset.save;saved.has(i)?saved.delete(i):saved.add(i);render()})
 }
 $('#role').onchange=$('#q').oninput=render
 all('#types button').forEach(b=>b.onclick=()=>{type=b.textContent;activate(b);render()})
 all('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;activate(b);render()})
 $('#start').onclick=()=>read(Math.max(0,data.findIndex((_,i)=>!done.has(i))))
 $('#publish').onclick=()=>{
  modal('Kaynak ekle','<form><label>Başlık<input required maxlength="50" name="title"></label><label>Rehber metni<textarea required name="text"></textarea></label><label>Erişim<select name="access"><option>Tüm üyeler</option><option>Plus üyeler</option></select></label><button class="action">Ekle</button></form>')
  $('form').onsubmit=e=>{e.preventDefault();let a=e.target.elements;data.push([a.title.value,'Rehber',a.access.selectedIndex,a.text.value]);dlg.close();$('#q').value='';$('[data-tab=all]').click();$('#types button').click();$('#library article:last-child').scrollIntoView()}
 }
 render()
}
if($('#rows')){
 $('#glass').onclick=e=>{const on=document.body.classList.toggle('glass');e.target.setAttribute('aria-pressed',on)}
 const states=['Bekliyor','Kazanıldı','Kapatıldı'],colors=['#fac477','#18856c','#b7c8c6'],months=['Tem','Ağu','Eyl','Eki','Kas','Ara']
 const rows=[['Kumru Kahve',8500,0,5],['Kuzey Berber',6500,1,5],['Papatya Çiçek',7500,1,5],['Lale Güzellik',9000,0,5],['Demir Spor',12000,1,4],['Mira Mobilya',5500,2,4],['Eksen Studio',8200,1,3],['Kent Teknik',4800,1,2],['Yaka Tasarım',9700,1,1],['Nova Ofis',6000,1,0]]
 const money=n=>n.toLocaleString('tr-TR')+' ₺'
 let flt=''
 function render(){
 const start=$('#period').selectedIndex*3,display=rows.filter(r=>r[3]>=start)
 const totals=months.map((m,i)=>display.reduce((s,r)=>s+(r[2]===1&&r[3]===i?r[1]:0),0))
 const counts=states.map((_,i)=>display.filter(r=>r[2]===i).length)
 $('#metrics').innerHTML=['Kazanılan tutar','Açık teklif','Müşteri'].map((t,i)=>'<article><span>'+t+'</span><b>'+[money(totals.reduce((a,b)=>a+b)),counts[0],display.length][i]+'</b></article>').join('')
 $('#bars').innerHTML=months.map((m,i)=>i<start?'':'<div title="'+money(totals[i])+'">'+(totals[i]/1000).toLocaleString('tr-TR')+' bin<i style="height:'+totals[i]/Math.max(1,...totals)*68+'%"></i>'+m+'</div>').join('')
 let x=counts[0]/display.length*100,y=x+counts[1]/display.length*100
 $('#donut').innerHTML='<i style="background:conic-gradient('+colors[0]+' '+x+'%,'+colors[1]+' 0 '+y+'%,'+colors[2]+' 0)"><span>'+display.length+'</span></i><div>'+states.map((t,i)=>'<p><u style="background:'+colors[i]+'"></u>'+t+' · '+counts[i]+'</p>').join('')+'</div>'
 $('#activity').innerHTML=display.slice(0,5).map(r=>'<p><b>'+esc(r[0])+'</b> · '+money(r[1])+' · '+states[r[2]]+'</p>').join('')
 list()
 }
 const tasks=[['Kumru Kahve teklifini takip et',0],['Demir Spor ile görüşme notlarını gir',1],['Yeni müşteri listesini gözden geçir',0]]
 function drawTasks(){
  $('#tasks').innerHTML=tasks.map((t,i)=>'<label class="task"><input type="checkbox" data-t="'+i+'"'+(t[1]?' checked':'')+'>'+esc(t[0])+'</label>').join('')
  $('#taskcount').textContent=tasks.filter(t=>t[1]).length+' / '+tasks.length+' tamam'
  all('[data-t]').forEach(c=>c.onchange=()=>{tasks[c.dataset.t][1]=+c.checked;drawTasks()})
 }
 $('#taskform').onsubmit=e=>{e.preventDefault();tasks.push([$('#taskin').value,0]);$('#taskin').value='';drawTasks()}
 drawTasks();console.assert($('#taskcount').textContent==='1 / 3 tamam','görev sayacı hatalı')
 function list(){
 $('#rows').innerHTML=rows.map(([name,n,status,m],i)=>m<$('#period').selectedIndex*3||(flt&&states[status]!==flt)||!name.toLocaleLowerCase('tr').includes($('#q').value.toLocaleLowerCase('tr'))?'':'<div class="row"><b><i class="av">'+esc(name[0])+'</i><button class="link" data-d="'+i+'">'+esc(name)+'</button></b><span>'+money(n)+'</span><select aria-label="Teklif durumu" data-s="'+status+'" data-i="'+i+'">'+states.map((s,j)=>'<option '+(status===j?'selected':'')+'>'+s+'</option>').join('')+'</select></div>').join('')||'<p>Müşteri bulunamadı.</p>'
 all('[data-i]').forEach(s=>s.onchange=()=>{rows[s.dataset.i][2]=s.selectedIndex;render()})
 all('[data-d]').forEach(b=>b.onclick=()=>{
  const r=rows[b.dataset.d]
  modal(r[0],'<p>Teklif: <b>'+money(r[1])+'</b> · Durum: <b>'+states[r[2]]+'</b></p><label>Müşteri notu<textarea id="note" maxlength="200">'+esc(r[4]||'')+'</textarea></label><button class="action" id="savenote">Notu kaydet</button>')
  $('#savenote').onclick=()=>{r[4]=$('#note').value;dlg.close()}
 })
 }
 $('#q').oninput=list;$('#period').onchange=render
 all('#flt button').forEach(b=>b.onclick=()=>{flt=b.textContent==='Tümü'?'':b.textContent;activate(b);list()})
 $('#add').onclick=()=>{
  modal('Örnek müşteri ekle','<form><label>İşletme adı<input required name="company" maxlength="44"></label><label>Teklif tutarı (TL)<input type="number" required min="1" max="999999" name="amount"></label><button class="action">Listeye ekle</button></form>')
  $('form').onsubmit=e=>{e.preventDefault();let f=e.target.elements;rows.unshift([f.company.value,+f.amount.value,0,5]);$('#q').value='';dlg.close();render();$('#customers').scrollIntoView()}
 }
 render()
}
if($('#works')){
 const nv=$('header nav')
 nv.onpointermove=e=>all('header nav a').forEach(a=>{const r=a.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));a.style.transform='scale('+(1+.45*Math.max(0,1-d/90))+')'})
 nv.onpointerleave=()=>all('header nav a').forEach(a=>a.style.transform='')

 const projects=[['kafe','Kumru Kahve','Web'],['cicek','Papatya Çiçek','Kimlik'],['berber','Kuzey Berber','Web']]
 all('#types button').forEach(b=>b.onclick=()=>{
  activate(b)
  $('#works').innerHTML=projects.map(([n,t,k])=>b.textContent==='Tümü'||b.textContent===k?'<a href="../'+n+'-demo/index.html"><img alt="" src="../img/'+n+'-demo.jpg">'+t+' · '+k+' →</a>':'').join('')
 })
 $('#types button').click()
 all('.brief').forEach(b=>b.onclick=()=>{
  modal('Proje talebi','<form><label>Proje türü<select name="kind"><option>Web tasarımı</option><option>Görsel kimlik</option></select></label><label>Bütçe aralığı<select name="budget"><option>Henüz belirsiz</option><option>Küçük, tek sayfa</option><option>Orta, çok sayfa</option></select></label><label>Projenizi anlatın<textarea name="note" required maxlength="450"></textarea></label><button class="action">Talebi önizle</button></form>')
  $('form').onsubmit=e=>{e.preventDefault();let f=e.target.elements;modal(f.kind.value,'<p>'+esc(f.note.value)+'</p><p>Bütçe: '+esc(f.budget.value)+'</p>Bu bir demodur. Talep gönderilmedi.')}
 })
}
