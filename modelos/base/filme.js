// Toca os filmes: uma linha do tempo só. As animações são de CSS; aqui o tempo delas é escolhido quadro a quadro, por isso dá para pausar e voltar.
const quadros={}
/** folha(canvas): limpa e ajusta o canvas; devolve [ctx, largura, altura] */
const folha=cv=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==(w*d|0)||cv.height!==(h*d|0)){cv.width=w*d;cv.height=h*d}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return [c,w,h]}
/** lugar(el, pai): centro do elemento dentro do pai, sem contar transformações */
const lugar=(el,pai)=>{let x=el.offsetWidth/2,y=el.offsetHeight/2,e=el;while(e&&e!==pai){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return [x,y]}
/** passos(s, [[segundo, valor]...]): valor entre os pontos, com partida e chegada macias */
const passos=(s,l)=>{let i=0;while(i<l.length-1&&s>=l[i+1][0])i++;const a=l[i],b=l[i+1];return b?mix(a[1],b[1],suave(lim((s-a[0])/(b[0]-a[0])))):a[1]}
function filme(){let ini=0,T=0,ult=0,toca=!calmo;const fm=$('.fm'),b=$('.fc button'),r=$('.fc input'),rel=$('.fc span'),L=$$(':scope>section',fm).map((el,i)=>{const d=+el.dataset.d,a=ini;ini+=d-(+el.dataset.x||0);el.style.zIndex=i;return {el,a,d,an:el.getAnimations({subtree:true})}}),F=L[L.length-1],total=F.a+F.d,m=s=>'0:'+String(Math.floor(s/1000)).padStart(2,'0')
L.forEach(c=>c.an.forEach(a=>a.pause()));r.max=total
const poe=t=>{T=lim(t,0,total);L.forEach(c=>{const s=T-c.a,v=s>=0&&(s<c.d||c===F);if(v!==c.v){c.v=v;c.el.style.visibility=v?'visible':'hidden'}if(v){c.an.forEach(a=>a.currentTime=Math.min(s,c.d));const f=quadros[c.el.id];f&&f(s/1000,lim(s/c.d),c.el)}});r.value=T;rel.textContent=m(T)+' / '+m(total)}
const botao=()=>{b.innerHTML=toca?'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>':'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 1l11 7-11 7z"/></svg>';b.setAttribute('aria-label',toca?(ing?'Pause':'Pausar'):(ing?'Play':'Tocar'))}
b.onclick=()=>{toca=!toca;if(toca&&T>=total)T=0;botao()};r.oninput=()=>{toca=false;botao();poe(+r.value)}
addEventListener('keydown',e=>{if(e.key===' '&&e.target===document.body){e.preventDefault();b.click()}})
window.poeFilme=t=>{toca=false;botao();poe(t)};window.totalFilme=total
let fim=0;botao();poe(calmo?total:0);laco(fm,t=>{const d=Math.min(60,t-ult);ult=t;if(!toca)return;if(T>=total){fim+=d;if(fim>1600){fim=0;T=0}else return}poe(T+d)})}
document.fonts.ready.then(()=>requestAnimationFrame(filme))
