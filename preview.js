function previewRequest(url){
 const box=document.createElement('dialog')
 box.style.cssText='position:fixed;inset:0;margin:auto;padding:26px;width:min(92vw,440px);height:fit-content;max-height:85dvh;background:white;color:#172132;border:1px solid #ccc;border-radius:18px;font:16px/1.5 system-ui;text-align:left;overflow:auto;z-index:99999'
 box.innerHTML='<strong>Demo önizlemesi</strong><p style="white-space:pre-wrap;overflow-wrap:anywhere;margin:16px 0;color:#172132"></p>Bu örnekte arama yapılmaz ve mesaj gönderilmez.<br><button style="background:#172132;color:white;border:0;border-radius:10px;padding:12px 20px;margin-top:18px;cursor:pointer">Kapat</button>'
 box.querySelector('p').textContent=new URL(url).searchParams.get('text') || (url.startsWith('tel:')?'Bu düğme müşterinin işletmeyi aramasını sağlar.':'Bu düğme işletmeyle WhatsApp görüşmesi başlatır.')
 document.body.append(box)
 box.querySelector('button').onclick=()=>box.close()
 box.onclose=()=>box.remove()
 box.showModal()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="tel:"],a[href*="wa.me/"]')
 if(a){e.preventDefault();e.stopImmediatePropagation();previewRequest(a.href)}
},true)
