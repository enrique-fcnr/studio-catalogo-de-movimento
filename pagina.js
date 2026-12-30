{
const C=window.CATALOGO,A=window.AVATARES||{},$=i=>document.getElementById(i),E=C.efeitos,M=C.modelos,H=document.documentElement;
const el=(t,o={},...f)=>{const n=Object.assign(document.createElement(t),o);n.append(...f);return n};
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),maiuscula=s=>s[0].toUpperCase()+s.slice(1);
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,cursor=matchMedia('(hover: hover) and (pointer: fine)').matches;
// L é o idioma: 0 português, 1 inglês. Os textos dos dados vêm em pares [português, inglês]
let L=H.lang==='en'?1:0;const tx=(a,b)=>L?b:a,pasta=()=>L?'en/':'';
const usam={};M.forEach(m=>m.efeitos.forEach(e=>(usam[e]=usam[e]||[]).push(m)));const porId=id=>E.find(e=>e.id===id),quantosUsam=e=>(usam[e.id]||[]).length;
const mini=x=>x.slug?`miniaturas/modelos/${pasta()}${x.slug}.webp`:`miniaturas/${pasta()}${x.id}.webp`,nomeDe=x=>x.slug?x.nome:x.nome[L];
const imagem=(x,preguica=true)=>el('img',{src:mini(x),alt:'',width:x.slug?640:720,height:x.slug?400:450,loading:preguica?'lazy':'eager',decoding:preguica?'async':'sync',onerror(){this.remove()}});
const marca=(caixa,ativo)=>caixa.querySelectorAll('button[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',b===ativo));
const opcao=(texto,fn,ligado)=>{const b=el('button',{type:'button',textContent:texto});b.setAttribute('aria-pressed',!!ligado);b.onclick=()=>fn(b);return b};
const muda=fn=>document.startViewTransition&&!calmo?anima(fn):fn();
const copiar=async(texto,b,volta)=>{let ok=true;try{await navigator.clipboard.writeText(texto)}catch{const t=el('textarea',{value:texto});(b.closest('dialog')||document.body).append(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?tx('Copiado','Copied'):tx('Não deu para copiar','Could not copy');setTimeout(()=>b.textContent=volta(),1800)};
// o código dos efeitos vem num arquivo por idioma, só quando precisa
const pedidos={},codigos=()=>{const v=L?'CODIGO_EN':'CODIGO_PT';return pedidos[v]=pedidos[v]||new Promise((ok,no)=>{if(window[v])return ok(window[v]);document.head.append(el('script',{src:`dados/codigo-${L?'en':'pt'}.js`,onload:()=>ok(window[v]),onerror:no}))})};
addEventListener('load',()=>setTimeout(codigos,600));

// ---------- avatares ----------
const retratos=[],retrato=a=>{const i=el('img',{src:'avatares/'+a.arquivo,alt:a.texto[L]});retratos.push([i,a.texto]);return i};
document.querySelectorAll('[data-avatar]').forEach(c=>{const a=A[c.dataset.avatar];if(!a)return c.remove();const i=retrato(a);i.loading='lazy';c.append(i);if(c.dataset.avatar==='sequencias'){c.className='guia';i.onload=()=>c.style.aspectRatio=i.naturalWidth+'/'+i.naturalHeight;if(a.lampada)c.append(el('img',{className:'raios',src:'avatares/'+a.raios,alt:''}),el('img',{className:'lampada',src:'avatares/'+a.lampada,alt:''}),el('button',{type:'button',id:'ideia'}))}});
const svg=(vb,html)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',vb);s.setAttribute('aria-hidden','true');s.innerHTML=html;return s};

// olhos da abertura: desenhados exatamente sobre os da imagem (1620 x 1580); só a íris se mexe
if(A.abertura){const b=$('boneco');b.append(Object.assign(retrato(A.abertura),{fetchPriority:'high'}));if(A.abertura.olhos){
 const O=[['M511 411.5 C515 407 519 404 524 401.8 C533 397.5 544 395 556 394.8 C566 394.8 576 397.5 583.5 402 C592 408.5 598 418 601.5 431 C592 432.3 580 433 570 432.8 C558 432.5 547 431.9 538 429.4 C528 426 517 419 511 411.5 Z',559,411,561,410,571.6,405.3,'#a3949b','#eee6e2','#e9d3c8'],['M701.5 442 C704 436 709 428 715.5 422 C724 416.5 734 414.8 744.5 415 C753 416.5 761 419.5 766.5 422.5 C773 427.5 777.5 434 780 440.5 C779.5 445 775 449.5 768.5 452 C761 453.5 752 453.6 744.5 452.4 C733 451.4 722 449.8 715.5 447.4 C710 445.6 705 443.6 701.5 442 Z',732.5,431.7,730.7,429.7,742.7,423.3,'#d9c0b8','#f3ebe6','#f5ece5']];
 const s=svg('0 0 1620 1580','<defs><radialGradient id="iris" cx=".45" cy=".68" r=".6"><stop stop-color="#6b3a31"/><stop offset=".6" stop-color="#4a2722"/><stop offset="1" stop-color="#1d0f0f"/></radialGradient><filter id="macio" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".9"/></filter></defs>'+O.map(([d,ix,iy,px,py,gx,gy,a,m,z],n)=>`<clipPath id="olho${n}"><path d="${d}"/></clipPath><linearGradient id="branco${n}"><stop stop-color="${a}"/><stop offset=".5" stop-color="${m}"/><stop offset="1" stop-color="${z}"/></linearGradient><g clip-path="url(#olho${n})"><path d="${d}" fill="url(#branco${n})"/><g class="iris" filter="url(#macio)"><circle cx="${ix}" cy="${iy}" r="22" fill="url(#iris)" stroke="#0d0506" stroke-width="3"/><circle cx="${px}" cy="${py}" r="14" fill="#020101"/></g><ellipse class="brilho" cx="${gx}" cy="${gy}" rx="4.800" ry="4" fill="#fff" filter="url(#macio)"/></g>`).join(''));
 b.append(s);const olha=(x,y)=>{s.style.setProperty('--x',x*10+'px');s.style.setProperty('--y',y*5+'px')};
 if(!calmo){for(const n of['pointermove','pointerdown'])addEventListener(n,e=>{const r=s.getBoundingClientRect();if(r.bottom<0)return;const dx=e.clientX-(r.left+r.width*.399),dy=e.clientY-(r.top+r.height*.266),d=Math.max(Math.hypot(dx,dy),r.width*.3);olha(dx/d,dy/d)});document.documentElement.addEventListener('pointerleave',()=>olha(0,0))}}}

// meditação: espia com um olho, o do lado em que o cursor está; o outro só abre depois que este fecha
if(A.ritmo){const c=$('calma'),i=retrato(A.ritmo);i.loading='lazy';c.append(i);if(A.ritmo.olhos&&!calmo){
 const O=[[611,387,694,390],[785,390,867,387]],s=svg('0 0 1472 1748',O.map(([a,,b],n)=>`<g opacity="0"><clipPath id="palpebra${n}"><rect x="${a-12}" y="352" width="${b-a+24}" height="70"/></clipPath><image href="avatares/boneco-meditando-palpebras.webp" x="596" y="350" width="288" height="74" clip-path="url(#palpebra${n})"/><clipPath id="fresta${n}"><path/></clipPath><g clip-path="url(#fresta${n})"><rect x="${a-5}" y="340" width="${b-a+10}" height="80" fill="#f1e8e3"/><g><circle cx="${(a+b)/2}" cy="389" r="20" fill="#4a2722" stroke="#0d0506" stroke-width="3"/><circle cx="${(a+b)/2}" cy="389" r="12" fill="#020101"/><ellipse cx="${(a+b)/2+8}" cy="386" rx="4" ry="3.500" fill="#fff"/></g></g><path class="cilio" fill="#1a0504"/></g>`).join(''));
 c.append(s);const G=[...s.children].map(g=>({g,fresta:g.querySelector('[id^=fresta] path'),cilio:g.querySelector('.cilio'),iris:g.querySelector('g>g')})),v=[0,0];let alvo=-1,lx=0,ly=0,laco=0;
 const pinta=()=>{let mexe=false;v.forEach((o,n)=>{const quer=alvo===n&&v[1-n]===0?.45:0;v[n]=Math.abs(quer-o)<.004?quer:o+(quer-o)*.2;if(v[n]!==quer||(alvo===n&&!quer))mexe=true;const [a,ya,b,yb]=O[n],m=(a+b)/2,t=414-v[n]*92,p=G[n];p.g.setAttribute('opacity',lim(v[n]/.06));p.fresta.setAttribute('d',`M${a} ${ya} Q${m} ${t} ${b} ${yb} Q${m} 417 ${a} ${ya} Z`);p.cilio.setAttribute('d',`M${a-2} ${ya-1} Q${m} ${t-9} ${b+2} ${yb-1} Q${m} ${t+6} ${a-2} ${ya-1} Z`);p.iris.setAttribute('transform',`translate(${lx} ${ly})`)});laco=mexe?requestAnimationFrame(pinta):0};
 const acorda=()=>{laco=laco||requestAnimationFrame(pinta)};
 const perto=e=>{const r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const dx=(e.clientX-r.left-r.width/2)/r.width,dy=(e.clientY-r.top-r.height*.22)/r.height;alvo=Math.abs(dx)<1&&Math.abs(dy)<.5?(dx<0?0:1):-1;lx=lim(dx*3,-1)*11;ly=lim(dy*3,-1)*5;acorda()};
 addEventListener('pointermove',perto);addEventListener('pointerdown',perto);document.documentElement.addEventListener('pointerleave',()=>{alvo=-1;acorda()})}}

// ---------- nome, esteira, rodapé ----------
$('nome').append(...[...'ENRIQUE'].map(l=>el('b',{},el('i',{textContent:l}))));
$('gigante').append(...[...'FERNANDES'].map((l,n)=>{const i=el('i',{textContent:l});i.style.setProperty('--i',n);return i}));
const ESTEIRA=['46','57','18','50','31','02','43','55','06','53','25','49','47','32','56','42','61','37'].map(porId);
const desenhaEsteira=()=>{const t=$('esteira').firstElementChild;t.replaceChildren();for(let v=0;v<2;v++)ESTEIRA.forEach(e=>{const b=el('button',{type:'button',tabIndex:-1,title:e.nome[L]},imagem(e,false));b.onclick=()=>abre(e,b);t.append(b)})};

// ---------- efeito ao vivo ----------
// roda dentro do quadro: rola a página, mexe um cursor de mentira ou clica, até a pessoa assumir
const piloto=(uso)=>`<script>{let on=1,t0=0,c0=0;const max=()=>document.documentElement.scrollHeight-innerHeight,uso=${JSON.stringify(uso)};
addEventListener('message',e=>{if(e.data==='toca'){on=1;t0=0}if(e.data==='para')on=0});
for(const n of['pointermove','pointerdown','wheel','keydown'])addEventListener(n,e=>{if(e.isTrusted)on=0},{passive:true,capture:true});
requestAnimationFrame(function f(t){if(on){t0=t0||t;const s=(t-t0)/1000;if(uso==='rola'){const m=max(),d=Math.max(4,m/innerHeight*1.9);let k=(s-.6)/d;if(k>1+1.6/d){t0=t;k=0}scrollTo(0,m*Math.min(1,Math.max(0,k)))}else if(uso==='mexe'){const x=innerWidth*(.5+.3*Math.cos(s*1.1)),y=innerHeight*(.55+.33*Math.sin(s*1.7)),a=document.elementFromPoint(x,y)||document.body;for(const n of['pointermove','pointerover'])a.dispatchEvent(new PointerEvent(n,{clientX:x,clientY:y,bubbles:true,pointerType:'mouse'}))}else if(uso.startsWith('clica')&&s-c0>1.5){c0=s;const x=innerWidth/2,y=innerHeight/2,a=uso==='clica'?document.elementFromPoint(x,y):document.querySelector('button');a&&a.dispatchEvent(new MouseEvent('click',{clientX:x,clientY:y,bubbles:true}))}}requestAnimationFrame(f)})}<\/script>`;
const comPiloto=(e,codigo,previa)=>calmo||(!previa&&e.uso.startsWith('clica'))?codigo:codigo.replace('</body>',()=>piloto(e.uso)+'</body>');
const enderecoDe=m=>`modelos/${pasta()}${m.slug}.html`;
let previa,espera,anda;
const solta=()=>{clearTimeout(espera);cancelAnimationFrame(anda);previa?.remove();previa=null};
const vive=(caixa,x)=>{if(calmo||!cursor||['arrasta','passa'].includes(x.uso))return;solta();espera=setTimeout(async()=>{const q=el('iframe',{tabIndex:-1,title:''}),[W,A]=x.slug?[1280,800]:[960,600],w=caixa.clientWidth,h=caixa.clientHeight,z=Math.max(w/W,h/A);q.setAttribute('aria-hidden','true');q.style.width=w/z+'px';q.style.height=h/z+'px';q.style.transform=`scale(${z})`;previa=q;
 if(x.slug)q.src=enderecoDe(x);else{const c=await codigos().catch(()=>0);if(!c||previa!==q)return;q.srcdoc=comPiloto(x,c[x.id],true)}
 q.onload=()=>setTimeout(()=>{q.classList.add('on');if(!x.slug)return;let t0=0;const desce=t=>{if(previa!==q)return;t0=t0||t;try{const j=q.contentWindow,m=j.document.documentElement.scrollHeight-j.innerHeight;j.scrollTo({top:Math.min(m,Math.max(0,(t-t0)/1000-1)*330),behavior:'instant'})}catch{return}anda=requestAnimationFrame(desce)};anda=requestAnimationFrame(desce)},x.slug?250:120);caixa.append(q)},x.slug?220:130)};
const quadro=(x,texto,resumo)=>{const t=el('span',{className:'tela'},imagem(x)),b=el('button',{type:'button'},t,el('strong',{textContent:texto}),...(resumo?[el('small',{textContent:resumo})]:[]));b.onpointerenter=()=>vive(t,x);b.onpointerleave=solta;b.onclick=()=>{solta();abre(x,t)};return b};

// animação de troca; em máquina lenta o navegador desiste dela, e isso não é erro
const anima=f=>{const t=document.startViewTransition(f);t.ready.catch(()=>{});t.finished.catch(()=>{});return t};

// ---------- grade ----------
const grandes=['02','18','23','31','39','46','50','55','57','61'];let cartoes=[],grupo=-1;const GRUPOS=E.reduce((g,e)=>g.some(x=>x[0]===e.grupo[0])?g:[...g,e.grupo],[]);
function desenhaEfeitos(){
 $('modo').textContent=calmo?tx('Clique em um para abrir, testar e copiar o código.','Click one to open it, try it and copy the code.'):cursor?tx('Passe o cursor para ver o efeito vivo. Clique para abrir, testar e copiar o código.','Hover to see the effect live. Click to open it, try it and copy the code.'):tx('Toque em um para ver vivo, testar e copiar o código.','Tap one to see it live, try it and copy the code.');
 cartoes=E.map(e=>{const b=quadro(e,e.nome[L],e.quando[L]);b.className='ef'+(grandes.includes(e.id)?' gr':'');b.hidden=grupo>=0&&e.grupo[0]!==GRUPOS[grupo][0];return b});$('grade').replaceChildren(...cartoes);
 const filtra=n=>b=>{grupo=n;marca($('grupos'),b);muda(()=>cartoes.forEach((c,i)=>c.hidden=n>=0&&E[i].grupo[0]!==GRUPOS[n][0]))};
 $('grupos').replaceChildren(opcao(`${tx('Todos','All')} (${E.length})`,filtra(-1),grupo<0),...GRUPOS.map((g,n)=>opcao(g[0]==='Novidades da plataforma'?tx('Novidades','New'):g[L],filtra(n),grupo===n)))}

// ---------- palco: mostra um efeito ou um modelo ----------
const D=$('palcao'),pl=$('palco'),qd=$('quadro');let atual,fila=E,sozinho=false,origem;
const estado=()=>{pl.classList.toggle('preso',sozinho);$('dica').textContent=atual.slug?atual.gesto?.[L]||'':atual.uso==='rola'?(calmo?'':sozinho?tx('Rolar eu mesmo','Scroll it myself'):tx('Tocar sozinho','Play by itself')):{mexe:tx('Passe o cursor','Move the cursor'),clica:tx('Clique no quadro','Click the frame'),'clica-botao':tx('Clique no botão','Click the button'),arrasta:tx('Arraste','Drag'),passa:tx('Passe o cursor','Move the cursor')}[atual.uso]||'';$('dica').hidden=!$('dica').textContent};
const modo=auto=>{sozinho=auto;estado();qd.contentWindow?.postMessage(auto?'toca':'para','*')};
const bloco=(titulo,...f)=>[el('strong',{textContent:titulo}),...f],par=t=>el('p',{textContent:t});
const botao=(texto,fn)=>{const b=el('button',{type:'button',className:'bt',textContent:texto()});b.onclick=()=>fn(b,texto);return b};
const elosDe=(X,nome=nomeDe)=>el('div',{className:'fila'},...X.map(x=>{const b=el('button',{type:'button',textContent:nome(x)});b.onclick=()=>{origem=null;fila=x.slug?M:E;mostra(x);D.scrollTo({top:0,behavior:calmo?'auto':'smooth'})};return b}));
const botaoCel=()=>{const b=botao(()=>tx('Ver no celular','Phone view'),b=>b.setAttribute('aria-pressed',pl.classList.toggle('cel')));b.id='cel';b.setAttribute('aria-pressed',pl.classList.contains('cel'));return b};
async function mostra(x){
 atual=x;pl.classList.toggle('mod',!!x.slug);$('titulo').textContent=nomeDe(x);pl.style.backgroundImage=`url(${mini(x)})`;qd.classList.remove('on');qd.onload=()=>qd.classList.add('on');sozinho=x.uso==='rola'&&!calmo;estado();
 try{history.replaceState(null,'',x.slug?'#modelo-'+x.slug:'#efeito-'+x.id)}catch{}
 if(x.slug){qd.removeAttribute('srcdoc');qd.src=enderecoDe(x);
  const pag=el('a',{className:'bt',href:enderecoDe(x),target:'_blank',textContent:tx('Abrir a página','Open the page')}),papeis=tx('fundo texto marca detalhe superfície','background text brand accent surface').split(' ');
  $('sobre').replaceChildren(el('div',{},...bloco(maiuscula(x.area[L]),par(x.ideia[L])),...(x.quando?bloco(tx('Quando usar','When to use'),par(x.quando[L])):[]),el('div',{className:'acoes'},pag,botao(()=>tx('Copiar ficha','Copy sheet'),(b,t)=>copiar(FICHA(C,x,L),b,t)),botaoCel())),
   el('div',{},...(x.secoes.length?bloco(tx('Seções, em ordem','Sections, in order'),el('ol',{},...x.secoes.map(([k])=>el('li',{},C.modulos[k].nome[L])))):bloco(tx('Como funciona','How it works'),...x.efeitos.map(i=>par(porId(i).como[L]))))),
   el('div',{},...bloco(tx('Cores e letra','Colors and type'),el('div',{className:'tons'},...x.cores.map((c,n)=>{const i=el('i');i.style.setProperty('--c',c);return el('span',{title:papeis[n]},i,c)})),par(x.letra[L])),...(x.efeitos.length?bloco(tx('Efeitos usados','Effects used'),elosDe(x.efeitos.map(porId))):[]),...bloco(tx('Parecidos','Similar'),elosDe(x.parecidos.map(s=>M.find(m=>m.slug===s))))));return}
 qd.removeAttribute('src');const onde=usam[x.id]||[],lado=el('div',{},...bloco(onde.length?tx(`Usado em ${onde.length} ${onde.length===1?'modelo':'modelos'}`,`Used in ${onde.length} ${onde.length===1?'model':'models'}`):tx('Arquivo','File')));
 if(onde.length){const f=elosDe(onde.slice(0,6));if(onde.length>6){const b=el('button',{type:'button',textContent:tx(`ver todos (${onde.length})`,`see all (${onde.length})`)});b.onclick=()=>{origem=null;sai();filtra(x.id);$('modelos').scrollIntoView()};f.append(b)}lado.append(f)}
 lado.append(el('p',{style:'margin-top:14px'},el('code',{textContent:`efeitos/${pasta()}${x.arquivo}`})));
 $('sobre').replaceChildren(el('div',{},...bloco(tx('Quando usar','When to use'),par(x.quando[L])),el('div',{className:'acoes'},botao(()=>tx('Copiar código','Copy code'),async(b,t)=>copiar((await codigos())[x.id],b,t)),botaoCel(),botao(()=>tx('Tela cheia','Full screen'),()=>{modo(false);qd.requestFullscreen?.().catch(()=>{})}))),el('div',{},...bloco(tx('Como funciona','How it works'),par(x.como[L]))),lado);
 const c=await codigos().catch(()=>0);if(c&&atual===x)qd.srcdoc=comPiloto(x,c[x.id]);
}
function abre(x,de){solta();origem=de;fila=x.slug?(achados.includes(x)?achados:M):E;const vai=()=>{if(de)de.style.viewTransitionName='';mostra(x);if(!D.open)D.showModal();D.scrollTop=0;H.style.overflow='hidden';pl.style.viewTransitionName='palco'};if(de&&document.startViewTransition&&!calmo){de.style.viewTransitionName='palco';anima(vai)}else vai()}
function sai(){if(!D.open)return;const volta=()=>{pl.style.viewTransitionName='';D.close()};const alvo=origem?.isConnected&&!origem.closest('[hidden]')&&!origem.closest('.esteira')?origem:null;if(alvo&&document.startViewTransition&&!calmo){const t=anima(()=>{volta();alvo.style.viewTransitionName='palco'});t.finished.finally(()=>alvo.style.viewTransitionName='')}else volta()}
D.addEventListener('close',()=>{qd.removeAttribute('src');qd.srcdoc='';H.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search)}catch{}});
D.addEventListener('cancel',ev=>{ev.preventDefault();sai()});$('fecha').onclick=sai;
const vizinho=n=>{const v=fila[(fila.indexOf(atual)+n+fila.length)%fila.length];mostra(v);origem=v.slug?null:cartoes[E.indexOf(v)].querySelector('.tela')};$('antes').onclick=()=>vizinho(-1);$('depois').onclick=()=>vizinho(1);
D.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')vizinho(-1);if(ev.key==='ArrowRight')vizinho(1)});
$('capa').onclick=()=>modo(false);$('dica').onclick=()=>{if(atual.uso==='rola')modo(!sozinho);else $('dica').hidden=true};
$('sorteia').onclick=()=>abre(E[Math.random()*E.length|0]);

// ---------- ranking ----------
const RANK=[...E].sort((a,b)=>quantosUsam(b)-quantosUsam(a)).slice(0,14),PAG=M.filter(m=>m.tipo[0]==='página');
const luz=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);return .3*r+.59*g+.11*b};
const FIM=PAG.filter(m=>m.efeitos.includes('16')).length,SEC=PAG.map(m=>m.secoes.length).sort((a,b)=>a-b),ESC=PAG.filter(m=>luz(m.cores[0])<.25).length;
function desenhaRanking(){
 $('barras').replaceChildren(...RANK.map(e=>{const n=quantosUsam(e),i=el('i');i.style.setProperty('--n',n/quantosUsam(RANK[0])*100+'%');const b=el('button',{type:'button'},el('span',{textContent:e.nome[L]}),el('b',{textContent:n}),i);b.onclick=()=>abre(e);return b}));
 $('fatos').replaceChildren(...[[tx(`${FIM} de ${PAG.length}`,`${FIM} of ${PAG.length}`),tx('páginas fecham com o nome da marca na largura toda.','pages close with the brand name across the full width.')],[SEC[SEC.length>>1],tx('seções tem a página típica, da abertura ao rodapé.','sections in the typical page, from opening to footer.')],[tx(`${ESC} de ${PAG.length}`,`${ESC} of ${PAG.length}`),tx('páginas têm fundo escuro.','pages have a dark background.')]].map(([n,t])=>el('div',{},el('b',{className:'g',textContent:n}),t)))}

// ---------- sequências ----------
const REC=[
 [['Produto físico','Physical product'],[['18','abertura com o produto e o nome','opening with the product and the name'],['01','a promessa, numa frase','the promise, in one sentence'],['08','o produto acompanha a leitura','the product follows the reading'],['11','do que ele é feito','what it is made of'],['35','sabores ou frases curtas','flavors or short lines'],['16','fim','ending']]],
 [['Software','Software'],[['12','abertura calma, com o painel','calm opening, with the dashboard'],['33','o produto funcionando','the product at work'],['09','como começa a usar','how to get started'],['59','as dúvidas, em conversa','the questions, as a chat'],['27','cadastro','sign-up'],['16','fim','ending']]],
 [['Estúdio ou portfólio','Studio or portfolio'],[['47','a página se monta na abertura','the page builds itself in the opening'],['17','quem é, em duas linhas','who it is, in two lines'],['23','todos os trabalhos','all the work'],['06','três trabalhos em destaque','three featured projects'],['56','bastidores, em fotos soltas','behind the scenes, in loose photos'],['37','fim com o nome','ending with the name']]],
 [['Restaurante ou café','Restaurant or café'],[['03','da rua para dentro','from the street to the inside'],['57','um dia na casa','a day in the house'],['31','os pratos','the dishes'],['14','o salão por trás do texto','the room behind the text'],['28','reserva','booking'],['16','fim','ending']]],
 [['Imóvel, hotel, arquitetura','Property, hotel, architecture'],[['02','a chegada, em plano contínuo','the arrival, in one continuous shot'],['14','a mesma cena com o texto por cima','the same scene with text over it'],['30','os ambientes','the rooms'],['15','antes e depois da obra','before and after the works'],['28','visita marcada','visit booked']]],
 [['Escritório ou clínica','Office or clinic'],[['17','abertura só com texto','text-only opening'],['09','como é o atendimento','how the service works'],['10','o caminho do cliente','the client’s path'],['32','depoimentos de verdade','real testimonials'],['29','simulação','simulation'],['27','contato','contact']]],
 [['Evento ou música','Event or music'],[['52','a contagem abre o palco','the count opens the stage'],['50','atrações em roda','the line-up on a wheel'],['20','horários no letreiro','times on the flip board'],['66','ouvir antes de ir','listen before you go'],['65','ingresso que destaca','a tear-off ticket'],['43','fim para brincar','an ending to play with']]]];
let receita=0;const guia=document.querySelector('.guia');let pisca;
const golpe=()=>$('golpe').replaceChildren(...REC[receita][1].map(([id,...papel],n)=>{const e=porId(id),li=el('li',{},quadro(e,papel[L],e.nome[L]));li.style.setProperty('--i',n);return li}));
const acende=()=>{if(!guia)return;clearTimeout(pisca);guia.classList.remove('acesa');pisca=setTimeout(()=>guia.classList.add('acesa'),calmo?0:260)};
function desenhaSeq(){$('tipos').replaceChildren(...REC.map(([t],n)=>opcao(t[L],b=>{receita=n;marca($('tipos'),b);golpe();$('golpe').scrollLeft=0;acende()},n===receita)));golpe();if($('ideia'))$('ideia').title=$('ideia').ariaLabel=tx('Sortear um tipo de site','Pick a random kind of site')}
if($('ideia')){$('ideia').onclick=()=>{const o=[...$('tipos').children].filter(b=>b.getAttribute('aria-pressed')!=='true'),b=o[Math.random()*o.length|0];b.click();b.scrollIntoView({block:'nearest',inline:'center'})};
 new IntersectionObserver((v,o)=>v[0].isIntersecting&&(acende(),o.disconnect()),{threshold:.6}).observe(guia)}

// ---------- ritmo: cada barra anda no tempo real ----------
const S='cubic-bezier(.2,.8,.2,1)',T=[
 ['Texto que sai do desfoque','Text out of blur','1,8 s',1800,'ease-in-out','Três ou quatro palavras em transição ao mesmo tempo, em onda.','Three or four words in transition at once, in a wave.'],
 ['Letras em ordem sorteada','Letters in random order','0,9 s',900,'linear','A frase inteira aparece junta, sem direção.','The whole sentence appears together, with no direction.'],
 ['Foto que cresce','Growing photo','0,8 s',800,S,'Cresce até encostar nas bordas; o texto só entra no fim.','It grows until it touches the edges; the text only comes at the end.'],
 ['Tinta que troca a foto','Ink that swaps the photo','0,4 s + 0,4 s',800,'ease-in-out','A borda é ruído, não uma linha reta.','The edge is noise, not a straight line.'],
 ['Troca em quadrados','Change in squares','0,35 s + 0,35 s',700,'linear','Cobre na diagonal, troca escondida, abre do mesmo jeito.','Covers diagonally, swaps unseen, opens the same way.'],
 ['Números que rolam','Rolling numbers','0,6 s',600,S,'Por coluna. Cada linha começa 0,13 s depois da anterior.','Per column. Each line starts 0.13 s after the previous one.'],
 ['Barra da lista','List bar','0,4 s',400,S,'Entra quase na hora e sai devagar, por isso deixa rastro.','It comes in almost at once and leaves slowly, so it leaves a trail.'],
 ['Tema dia e noite','Day and night theme','0,25 s',250,'cubic-bezier(.3,1.5,.5,1)','A bola passa um pouco do ponto e volta.','The ball overshoots a little and comes back.']];
let trilhos=[],relogio,ida=false;
function desenhaRitmo(){trilhos=[];$('tempos').replaceChildren(...T.map(([a,b,t,ms,curva,pa,pb])=>{const i=el('i');trilhos.push([i,ms,curva]);return el('li',{},el('div',{},el('strong',{textContent:tx(a,b)}),el('em',{textContent:L?t.replace(/,/g,'.'):t})),el('span',{className:'trilho'},i),el('p',{textContent:tx(pa,pb)}))}))}
if(!calmo){const anda=()=>{ida=!ida;trilhos.forEach(([i,ms,curva])=>{const fora='translateX(calc(100% - 52px))';i.animate({transform:ida?['none',fora]:[fora,'none']},{duration:ms,easing:curva,fill:'forwards'})})};new IntersectionObserver(([v])=>{clearInterval(relogio);if(v.isIntersecting){anda();relogio=setInterval(anda,2600)}}).observe($('tempos'))}

// ---------- modelos ----------
const COR=[['preto','black','#101114'],['branco','white','#ffffff'],['creme','cream','#f3e6cc'],['cinza','gray','#9aa1ab'],['azul','blue','#2f6bff'],['verde','green','#2f9e5b'],['limão','lime','#c9f23c'],['amarelo','yellow','#ffcf33'],['laranja','orange','#ff7a1f'],['vermelho','red','#e3342b'],['rosa','pink','#ff8fc0'],['roxo','purple','#7b46d8'],['marrom','brown','#7a4b2c']];
const familia=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),x=Math.max(r,g,b),n=Math.min(r,g,b),d=x-n,l=(x+n)/2,s=d?d/(1-Math.abs(2*l-1)):0,h=d?(x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4)*60:0;
 if(l<.1||(l<.17&&s<.5))return 'preto';if(l>.95||(l>.9&&d<.05))return 'branco';if(h>22&&h<68&&l>.8&&d<.26)return 'creme';if(d<.09)return 'cinza';if(h>=16&&h<48&&l<.42)return 'marrom';if(h<14||h>=345)return l>.7?'rosa':'vermelho';if(h<40)return 'laranja';if(h<61)return 'amarelo';if(h<84)return l>.45?'limão':'verde';if(h<186)return 'verde';if(h<254)return 'azul';if(h<298)return 'roxo';return 'rosa'};
const cores=M.map(m=>[m.cores[0],m.cores[2],m.cores[3]].map(familia));
const limpo=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let base=[];
const sel=$('usa'),caixaCores=$('cores');let quantos=12,cor='',achados=M;
function desenhaModelos(){const p=sel.value;
 sel.replaceChildren(el('option',{value:'',textContent:tx('Todos os efeitos','All effects')}),...E.filter(quantosUsam).sort((a,b)=>a.nome[L].localeCompare(b.nome[L],tx('pt','en'))).map(e=>el('option',{value:e.id,textContent:`${e.nome[L]} (${quantosUsam(e)})`})));sel.value=p;
 base=M.map(m=>limpo([m.nome,...m.tipo,...m.area,m.ideia[L],m.letra[L],m.vizinhas||'',...m.secoes.map(s=>C.modulos[s[0]].nome[L]),...m.efeitos.map(i=>porId(i).nome[L])].join(' ')));
 const limpa=el('button',{className:'bt',id:'limpa',type:'button',textContent:tx('Limpar','Clear')});limpa.onclick=()=>filtra('');
 caixaCores.replaceChildren(...COR.map(([a,b,c])=>{const k=opcao('',()=>{cor=cor===a?'':a;marca(caixaCores,cor?k:null);quantos=12;lista()},cor===a);k.style.setProperty('--c',c);k.ariaLabel=k.title=maiuscula(tx(a,b));return k}),limpa);lista()}
const cartaoModelo=m=>{const f=el('span',{className:'bandeira',ariaHidden:'true'},...[m.cores[0],m.cores[2],m.cores[3],m.cores[1]].map(c=>{const i=el('i');i.style.setProperty('--c',c);return i})),b=quadro(m,m.nome,m.area[L]);b.className='item';b.style.setProperty('--c',m.cores[0]);b.querySelector('strong').className='g';b.append(f);return b};
function lista(){const q=limpo($('busca').value).split(/\s+/).filter(Boolean),t=$('tipo').value,p=sel.value;
 achados=M.filter((m,n)=>(!t||m.tipo[0]===t)&&(!p||m.efeitos.includes(p))&&(!cor||cores[n].includes(cor))&&q.every(w=>base[n].includes(w)));if(cor)achados.sort((a,b)=>(cores[M.indexOf(b)][0]===cor)-(cores[M.indexOf(a)][0]===cor));
 $('limpa').hidden=!(q.length||t||p||cor);const c=$('conta'),e=p&&porId(p);c.replaceChildren(tx(`${achados.length} de ${M.length} modelos`,`${achados.length} of ${M.length} models`));if(e){const b=el('a',{href:'#efeito-'+e.id,textContent:tx('ver o efeito: ','see the effect: ')+e.nome[L]});b.onclick=ev=>{ev.preventDefault();abre(e)};c.append(' · ',b)}
 $('itens').replaceChildren(...(achados.length?achados.slice(0,quantos).map(cartaoModelo):[el('p',{className:'vazio',textContent:tx('Nenhum modelo com esses termos. Tente uma palavra só, como "mapa" ou "serifa".','No model matches. Try a single word, like "map" or "serif".')})]));
 $('mais').hidden=achados.length<=quantos;$('mais').textContent=tx('Mostrar mais ','Show ')+Math.min(24,achados.length-quantos)+tx('',' more')}
function filtra(p){$('busca').value='';$('tipo').value='';cor='';marca(caixaCores,null);sel.value=p;quantos=12;lista()}
for(const i of['busca','tipo','usa'])$(i).addEventListener('input',()=>{quantos=12;lista()});
$('mais').onclick=()=>{quantos+=24;lista()};
$('copia-pedido').onclick=()=>copiar($('pedido').textContent,$('copia-pedido'),()=>tx('Copiar o pedido','Copy the request'));

// ---------- idioma ----------
// textos fixos: data-en="..." guarda o inglês, data-en-nome="..." o de um atributo; o português sai do próprio HTML
const fixos=[...document.querySelectorAll('[data-en]')].map(n=>[n,n.innerHTML,n.dataset.en]),atributos=[...document.querySelectorAll('*')].flatMap(n=>[...n.attributes].filter(a=>a.name.startsWith('data-en-')).map(a=>{const k=a.name.slice(8);return [n,k,n.getAttribute(k),a.value]}));
function desenha(){H.lang=L?'en':'pt-BR';document.title=tx('Enrique Fernandes, catálogo de movimento','Enrique Fernandes, motion catalog');
 fixos.forEach(([n,a,b])=>n.innerHTML=tx(a,b));atributos.forEach(([n,k,a,b])=>n.setAttribute(k,tx(a,b)));retratos.forEach(([i,t])=>i.alt=t[L]);$('lingua').setAttribute('aria-checked',!!L);
 desenhaEsteira();desenhaEfeitos();desenhaRanking();desenhaSeq();desenhaRitmo();desenhaModelos();if(D.open)mostra(atual)}
$('lingua').onclick=()=>{L=1-L;try{localStorage.setItem('lang',tx('pt','en'))}catch{}try{const u=new URL(location);if(u.searchParams.has('lang')){u.searchParams.set('lang',tx('pt','en'));history.replaceState(null,'',u)}}catch{}
 const r=$('lingua').getBoundingClientRect();H.style.setProperty('--px',r.left+r.width/2+'px');H.style.setProperty('--py',r.top+r.height/2+'px');if(!document.startViewTransition||calmo)return desenha();
 H.classList.add('troca');anima(desenha).finished.finally(()=>H.classList.remove('troca'))};
desenha();

// ---------- menu e links diretos ----------
const elos=[...document.querySelectorAll('.menu a')],menu=document.querySelector('.menu');
const olheiro=new IntersectionObserver(v=>v.forEach(x=>{const a=elos.find(a=>a.hash==='#'+x.target.id);if(!a)return;if(x.isIntersecting){a.setAttribute('aria-current','true');menu.scrollLeft=a.offsetLeft-menu.clientWidth/2+a.offsetWidth/2}else a.removeAttribute('aria-current')}),{rootMargin:'-50% 0px -50%'});
document.querySelectorAll('main section').forEach(s=>olheiro.observe(s));
const pedido=()=>{const e=E.find(e=>location.hash==='#efeito-'+e.id)||M.find(m=>location.hash==='#modelo-'+m.slug);if(e&&(e!==atual||!D.open))abre(e)};pedido();addEventListener('hashchange',pedido);
}
