const ILETISIM = {
  whatsapp: "", // ülke koduyla, boşluksuz, örnek: 905xxxxxxxxx
  eposta: "efedemiral726@gmail.com",
  bionluk: "",  // Bionluk profil adresinin tamamı, https:// ile
  linkedin: ""  // LinkedIn profil adresinin tamamı, https:// ile
};
// [klasör, ad, açıklama, renk, paket]
const SITES = [
  ["berber-demo","Berber","Hizmet seç, saat ayır, WhatsApp'tan gönder.","#111111","Randevu ve menü"],
  ["kafe-demo","Kafe","Menüden sepete ekle, gel-al sipariş ver.","#6b4226","Katalog ve sipariş"],
  ["guzellik-demo","Güzellik salonu","Hizmet listesi ve kolay randevu.","#e0699a","Randevu ve menü"],
  ["spor-demo","Spor salonu","Ders programı ve üyelik paketleri.","#ffc800","Randevu ve menü"],
  ["ocakbasi-demo","Restoran","Menü ve masa rezervasyonu.","#8c2a1c","Randevu ve menü"],
  ["cicek-demo","Çiçekçi","Buket kataloğu ve kart notlu sipariş.","#2f6b4a","Katalog ve sipariş"],
];

if(window.parent!==window && ['#projeler','#teklif'].includes(location.hash)){
  window.parent.postMessage({kind:'efe-gallery',hash:location.hash,id:new URLSearchParams(location.search).get('ornek')},'*');
}
const $ = selector => document.querySelector(selector);
const heart = '<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true"><path d="M12 21 3.5 12C-2 5 7 0 12 6c5-6 14-1 8.5 6Z"/></svg>';
const featured = [[1,'Kumru Kahve'],[0,'Kuzey Berber'],[2,'Lale Güzellik'],[3,'Demir Spor'],[4,'Közde Ocakbaşı'],[5,'Papatya Çiçek']];
let slide = 0;
function showSlide(delta){
  slide = (slide + delta + featured.length) % featured.length;
  const [index, name] = featured[slide], [dir, label] = SITES[index];
  $('#feature').href = $('#title').href = dir+'/index.html';
  $('#cover').src = 'img/'+dir+'.jpg';
  $('#cover').alt = label+' demosunu aç';
  $('#domain').textContent = name;
  $('#title').textContent = name+' ↗';
  $('#counter').textContent = '0'+(slide+1)+' / 0'+featured.length;
}
$('#prev').onclick = ()=>showSlide(-1);
$('#next').onclick = ()=>showSlide(1);
showSlide(0);

const favorites = new Set();
try { JSON.parse(localStorage.getItem('efe.site.favs') || '[]').forEach(id=>favorites.add(id)); } catch {}
const categories = ['Tümü','Randevu ve menü','Katalog ve sipariş','Favoriler'];
let active = 0;
const dialog = $('#pd');
const choice = $('#choice');
function selectCategory(i){
  active=i;
  $('#query').value='';
  filter();
}
$('#saved').innerHTML=heart+' Favoriler';
$('#saved').onclick=()=>{selectCategory(3);location.hash='projeler';$('#filters').lastChild.focus({preventScroll:true})};
categories.forEach((name,i)=>{
  const button=document.createElement('button');
  button.textContent=name;
  button.onclick=()=>selectCategory(i);
  $('#filters').append(button);
});
const simplify = text => text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
const cards = SITES.map(([dir,name,info,color,type])=>{
  choice.add(new Option(name,dir));
  const item=document.createElement('article');
  item.innerHTML=`<a href="${dir}/index.html"><div class="shot" style="--accent:${color}"><img loading="lazy" src="img/${dir}.jpg" width="1280" height="840" alt=""></div><h3>${name} <span>↗</span></h3></a><button class="fav" aria-label="${name} favorisi" aria-pressed="${favorites.has(dir)}">${heart}</button><p>${info}</p><div class="actions"><button>Mobil önizleme</button><a href="?ornek=${dir}#teklif">Benzerini iste ↗</a></div>`;
  item.querySelector('.fav').onclick=event=>{
    if(favorites.has(dir)) favorites.delete(dir); else favorites.add(dir);
    try {localStorage.setItem('efe.site.favs',JSON.stringify([...favorites]))} catch {}
    event.currentTarget.setAttribute('aria-pressed',favorites.has(dir));
    filter();
  };
  item.querySelector('.actions button').onclick=()=>{
    $('#pn').textContent=name;
    $('#full').href=$('iframe').src=dir+'/index.html';
    dialog.showModal();
  };
  item.querySelector('.actions a').onclick=event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey)return;
    event.preventDefault();
    choice.value=dir;
    location.hash='teklif';
    choice.focus({preventScroll:true});
  };
  $('#grid').append(item);
  return {item,dir,type,search:simplify([name,info,type].join(' '))};
});
function filter(){
  const q=simplify($('#query').value.trim());
  let count=0;
  for(const card of cards){
    card.item.hidden = !(active===0 || (active===3 ? favorites.has(card.dir) : card.type===categories[active])) || !card.search.includes(q);
    if(!card.item.hidden)count++;
  }
  [...$('#filters').children].forEach((btn,i)=>btn.setAttribute('aria-pressed',i===active));
  $('#total').textContent=count;
  $('#empty').hidden=count>0;
  $('#empty p').textContent=active===3&&!q?'Bir tasarımı kaydetmek için kalbe dokun.':'Eşleşen proje bulunamadı.';
}
$('#query').oninput=filter;
$('#reset').onclick=()=>selectCategory(0);
filter();
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=> $('iframe').src='about:blank';
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const initial=new URLSearchParams(location.search).get('ornek');
if(SITES.some(([id])=>id===initial)) choice.value=initial;
$('#email').textContent=ILETISIM.eposta;
$('#email').href='mailto:'+ILETISIM.eposta;
function message(){
  const selected=choice.value ? ' '+choice.selectedOptions[0].text+' örneğini beğendim.' : '';
  return ('Merhaba Efe, projem için teklif almak istiyorum.'+selected+'\n\n'+$('#note').value).trim();
}
$('form').onsubmit=e=>{
  e.preventDefault();
  location.href='mailto:'+ILETISIM.eposta+'?subject=Web%20projesi&body='+encodeURIComponent(message());
};
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(message());$('#status').textContent='Mesaj kopyalandı.'}
  catch{$('#status').textContent=message()}
};
$('form').oninput=()=>$('#status').textContent='';
if(location.hash==='#teklif') $('#teklif').scrollIntoView();

window.addEventListener('message',e=>{
  if(e.source!==$('iframe').contentWindow || e.data?.kind!=='efe-gallery' || !dialog.open)return;
  if(!['#teklif','#projeler'].includes(e.data.hash))return;
  dialog.close();
  if(SITES.some(([dir])=>dir===e.data.id))choice.value=e.data.id;
  location.hash=e.data.hash;
  $(e.data.hash).scrollIntoView();
});
