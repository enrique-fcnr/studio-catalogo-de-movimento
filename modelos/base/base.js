// Base de movimento dos modelos. Sem biblioteca.
document.documentElement.classList.add('js')
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,faixa=(p,a,b)=>lim((p-a)/(b-a)),suave=t=>t*t*(3-2*t)
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const ing=document.documentElement.lang==='en',calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,toque=matchMedia('(hover: none)').matches
/** perto(el, fn): avisa quando o elemento chega perto da tela e quando sai */
const perto=(el,fn,m='15%')=>new IntersectionObserver(e=>fn(e[e.length-1].isIntersecting),{rootMargin:m}).observe(el)
/** laco(el, fn): repete fn a cada quadro só enquanto o elemento está perto da tela */
function laco(el,fn){let on=false,id;const f=t=>{fn(t);if(on)id=requestAnimationFrame(f)};perto(el,v=>{if(v===on)return;on=v;v?id=requestAnimationFrame(f):cancelAnimationFrame(id)})}
/** cena(el, fn): fn recebe de 0 a 1 enquanto a seção alta passa pela tela, com atraso leve */
function cena(el,fn){let s=-1,u=-1;addEventListener('resize',()=>u=-1);fn(0);laco(el,()=>{const r=el.getBoundingClientRect(),a=lim(-r.top/Math.max(1,r.height-innerHeight));s=s<0||calmo?a:s+(a-s)*.14;if(Math.abs(a-s)<.0005)s=a;if(s!==u){u=s;fn(s)}})}
/** passa(el, fn): fn recebe 0 quando o elemento entra por baixo e 1 quando sai por cima */
function passa(el,fn){let u=-1;laco(el,()=>{const r=el.getBoundingClientRect(),a=lim((innerHeight-r.top)/(innerHeight+r.height));if(a!==u){u=a;fn(a)}})}
/** aoVer(lista, fn): roda uma vez quando cada elemento aparece */
const aoVer=(l,fn,t=.25)=>{const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);fn(x.target)}}),{threshold:t});l.forEach(x=>o.observe(x))}
/** arrasta(el, {pega, move, solta}): arrastar com mouse ou dedo; na horizontal o toque ainda rola a página */
function arrasta(el,{pega,move,solta}){let id=null,x,y;el.style.touchAction='pan-y';(el.closest('.pc,section')||el).classList.add('arr');el.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;x=e.clientX;y=e.clientY;pega&&pega(e)});addEventListener('pointermove',e=>{if(e.pointerId!==id)return;move(e.clientX-x,e.clientY-y,e)});const f=e=>{if(e.pointerId!==id)return;id=null;solta&&solta(e.clientX-x,e.clientY-y,e)};addEventListener('pointerup',f);addEventListener('pointercancel',f)}
/** letras(el): separa em letras para animar, mantendo a frase inteira para o leitor de tela */
function letras(el){const li=el.innerHTML.split(/<br\s*\/?>/).map(h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent}),t=li.join(' ');el.innerHTML=`<span class="so-leitor">${t}</span>`+li.map(u=>u.split(' ').map(p=>`<span aria-hidden="true" style="display:inline-block;white-space:nowrap">${[...p].map(l=>`<i style="font-style:normal;display:inline-block">${l}</i>`).join('')}</span>`).join(' ')).join('<br>');return $$('i',el)}
/** cabe(el): ajusta a letra para a palavra ocupar a largura do pai */
function cabe(el){const f=()=>{const pa=el.parentElement,cs=getComputedStyle(pa),w=(pa.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight))*(+el.dataset.cabe||1);if(!w)return;el.style.fontSize='100px';el.style.fontSize=Math.min(w/el.scrollWidth*100,+el.dataset.max||9e3,innerHeight*(+el.dataset.alt||.6))+'px'};el.style.whiteSpace='nowrap';el.style.display='inline-block';f();document.fonts.ready.then(f);addEventListener('resize',f)}
$$('[data-cabe]').forEach(cabe)
aoVer($$('[data-sobe]'),e=>e.classList.add('v'),.12)
aoVer($$('[data-odo]'),e=>{const m=e.dataset.odo,n=parseFloat(m.replace(/\./g,'').replace(',','.')),d=(m.split(',')[1]||'').length,fm=v=>v.toLocaleString(document.documentElement.lang,{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:m.includes('.')});if(calmo)return;let i=0;(function f(t){i=i||t||0;const p=lim(((t||0)-i)/1300);e.textContent=fm(n*(1-(1-p)**4));p<1?requestAnimationFrame(f):e.textContent=fm(n)})()},.5)
// botões de envio: mostram as etapas do pedido; aqui nada é enviado de verdade
$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const b=$('button[type=submit]',f);if(!b||b.disabled)return;const o=b.textContent;b.disabled=true;b.textContent=ing?'Sending…':'Enviando…';setTimeout(()=>{b.textContent=b.dataset.ok||(ing?'Received':'Recebido');b.classList.add('ok')},900);setTimeout(()=>{b.textContent=o;b.disabled=false;b.classList.remove('ok');f.reset()},4200)}))
/** tela(canvas, fn): ajusta o canvas ao tamanho dele e chama fn(ctx, largura, altura, segundos) a cada quadro */
function tela(cv,fn){const c=cv.getContext('2d');let w=0,h=0;const m=()=>{const d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0)};m();new ResizeObserver(()=>{m();if(calmo)fn(c,w,h,0)}).observe(cv);if(calmo){fn(c,w,h,0);cv.parentElement.addEventListener('pointermove',()=>fn(c,w,h,0))}else laco(cv,t=>fn(c,w,h,t/1000));return c}
/** cursor(el): posição do mouse ou do dedo dentro do elemento; anda() aproxima com atraso leve; on vai de 0 a 1 */
function cursor(el){const p={x:0,y:0,ax:0,ay:0,on:0,al:0};const f=e=>{const r=el.getBoundingClientRect();p.ax=e.clientX-r.left;p.ay=e.clientY-r.top;if(!p.al&&p.on<.05){p.x=p.ax;p.y=p.ay}p.al=1};el.addEventListener('pointermove',f);el.addEventListener('pointerdown',f);el.addEventListener('pointerleave',()=>p.al=0);p.anda=(k=.14)=>{if(calmo)k=1;p.x+=(p.ax-p.x)*k;p.y+=(p.ay-p.y)*k;p.on+=(p.al-p.on)*(calmo?1:.1);return p};return p}
/** pixels(svg, w, h): desenha um SVG da página em w por h e devolve os pixels */
async function pixels(svg,w,h){const s=svg.cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width',w*6);s.setAttribute('height',h*6);const i=new Image;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(s));await i.decode();const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);return x.getImageData(0,0,w,h).data}
