const tabs=[...document.querySelectorAll('.datebar a')];
const days=[...document.querySelectorAll('.day')];
function activate(id){tabs.forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('selected',on); if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
activate('day1');
tabs.forEach(a=>a.addEventListener('click',()=>activate(a.hash.slice(1))));
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(visible.length)activate(visible[0].target.id);},{rootMargin:'-80px 0px -42% 0px'});
 days.forEach(x=>io.observe(x));
}
let toastTimeout;function toast(message){const n=document.querySelector('#toast');n.textContent=message;n.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>n.classList.remove('show'),2400);}
document.querySelector('#share').addEventListener('click',async()=>{
 const url=location.origin+location.pathname;
 try{if(navigator.share){await navigator.share({title:document.title,url});return;}if(navigator.clipboard){await navigator.clipboard.writeText(url);toast('已複製網站連結');return;}}
 catch(e){if(e.name==='AbortError')return;}
 const input=document.createElement('input');input.value=url;input.setAttribute('readonly','');input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();if(ok)toast('已複製網站連結');else window.prompt('複製分享連結',url);
});
