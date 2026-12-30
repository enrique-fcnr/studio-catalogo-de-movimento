// Gera as páginas de modelos/ a partir de fonte/. Uso: node modelos/monta-modelos.cjs [slug ...]
const fs=require('fs'),path=require('path'),D=__dirname,F=path.join(D,'fonte')
const cor=require('./fonte/cor.cjs'),{obj,zera}=require('./fonte/objetos.cjs'),{cena,retrato,C,CLIMAS,rnd}=require('./fonte/cenas.cjs'),L=require('./fonte/letra.cjs'),UI=require('./fonte/ui.cjs'),NOMES=require('./fonte/nomes.cjs'),EN=require('./fonte/en.cjs')
const M={...require('./fonte/aberturas.cjs'),...require('./fonte/meios.cjs'),...require('./fonte/meios2.cjs'),...require('./fonte/finais.cjs')}
const A='Archivo,"Arial Narrow",Arial,sans-serif',S='Garamond,Georgia,serif',DM='DM,"Segoe UI",system-ui,sans-serif',HO='Host,"Segoe UI",system-ui,sans-serif'
// letra: [família, peso, largura, caixa, espaço, altura, escala do título, escala do h3, largura média da letra, corpo, descrição]
const LETRAS={condensada:[A,900,'62%','uppercase','-.012em',.9,1.26,1.16,.44,DM,'Archivo condensada, peso 900, caixa-alta'],larga:[A,800,'125%','none','-.045em',.98,.76,.9,.72,DM,'Archivo larga, peso 800'],largacaixa:[A,900,'125%','uppercase','-.045em',.95,.64,.82,.86,DM,'Archivo larga, peso 900, caixa-alta'],gorda:[A,900,'100%','none','-.05em',.94,.94,1,.6,DM,'Archivo peso 900'],fina:[A,280,'108%','none','-.045em',1,.94,1,.55,DM,'Archivo fina, peso 280'],media:[A,620,'76%','none','-.025em',.97,1.1,1.08,.48,DM,'Archivo estreita, peso 620'],serifa:[S,400,'100%','none','-.03em',.98,1.12,1.16,.44,DM,'EB Garamond regular'],serifagorda:[S,700,'100%','none','-.035em',.94,1.1,1.14,.49,DM,'EB Garamond 700'],limpa:[DM,650,'100%','none','-.045em',1,.92,1,.55,DM,'DM Sans 650'],redonda:[DM,900,'100%','none','-.055em',.94,.96,1.02,.58,DM,'DM Sans 900'],tecnica:[HO,500,'100%','none','-.045em',1,.92,1,.54,HO,'Host Grotesk 500'],tecnicafina:[HO,300,'100%','none','-.05em',1.02,.96,1.04,.52,HO,'Host Grotesk 300']}
const legivel=(c,f,t,min)=>{let r=c;for(let i=0;i<=10;i++){r=cor.mis(c,t,i/10);if(cor.contraste(r,f)>=min)return r}return t}
function tons(p){const base=(f,t,m,s)=>{const S=s||cor.mis(f,t,.075);return {f,t,m,s:S,l:cor.mis(f,t,.2),ts:cor.sobre(S,t,f),sm:cor.sobre(m,p.t,p.f,'#ffffff','#101014'),mt:legivel(m,f,t,4.5),mm:cor.mis(m,'#000000',.14),a:p.a}}
const dentro=(f,...c)=>c.find(q=>cor.contraste(q,f)>=2.6)||cor.sobre(f,p.t,p.f),tx=f=>cor.sobre(f,p.t,p.f)
return {f:base(p.f,p.t,p.m,p.s),m:base(p.m,tx(p.m),dentro(p.m,p.a,p.f,p.t)),a:base(p.a,tx(p.a),dentro(p.a,p.m,p.f,p.t)),i:base(p.t,p.f,dentro(p.t,p.m,p.a,p.f)),s:base(p.s||cor.mis(p.f,p.t,.075),tx(p.s||cor.mis(p.f,p.t,.075)),p.m)}}
const vars=o=>Object.entries(o).map(([k,v])=>`--${k}:${v}`).join(';')
const arteUsada=new Set()
// Textos no formato 'português~inglês'. Sem o til, o texto vale para os dois.
const lingua=(v,l)=>typeof v==='string'?(v.includes('~')?v.split('~')[l]:v):Array.isArray(v)?v.map(q=>lingua(q,l)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,q])=>[k,k==='menu'?q.map(m=>{const [t,a]=m.split('#');return lingua(t,l)+'#'+a}):lingua(q,l)])):v
function monta(spec,num,todos,en=0){const d=lingua(spec,en),NM=en?EN.nomes:NOMES;let tomAgora='f';zera();const [cf,ct,cm,ca,cs]=d.cor,p={f:cf,t:ct,m:cm,a:ca,s:cs||cor.mis(cf,ct,.075)},T=tons(p);p.sm=T.f.sm;p.k=cor.lum(cf)<cor.lum(ct)?cf:ct;const lt=LETRAS[d.letra];if(!lt)throw Error('letra '+d.letra)
const nc=v=>({f:p.f,t:p.t,m:p.m,a:p.a,s:p.s,k:p.k})[v]||v,caixa=t=>lt[3]==='uppercase'?t.toUpperCase():t
const lin=t=>t.replace(/\*([^*]+)\*/g,'<span style="color:var(--mt)">$1</span>').replace(/\|/g,'<br>')
let primeira=true
const x={en,cor,p,num,nome:d.nome,rnd,lin,caixa,escuro:cor.lum(cf)<.2,menu:(d.menu||[]).map(q=>q.split('#')[0]),
h1:t=>`<h1>${lin(t)}</h1>`,bt:(t,v)=>`<a class="bt${v?' vaz':''}" href="#fim">${t}</a>`,ui:UI.ui,traco:L.traco,pixel:L.pixel,
norm:q=>{const [n,...r]=Array.isArray(q)?q:[q];let o=typeof r[0]==='object'?{...r[0]}:{c:r[0],a:r[1],n:r[2],k:r[3]};const [pc,pa]={m:['a','f'],a:['m','t']}[tomAgora]||['m','a'];o={c:nc(o.c||pc),a:nc(o.a||pa),k:nc(o.k||(cor.lum(p.k)<.1?p.k:'#16171f')),n:o.n??d.nome.toUpperCase()};return [n,o]},
obj:(q,cls)=>{const [n,o]=x.norm(q);return obj(n,{...o,cls})},corDe:q=>x.norm(q)[1].c,
inline:c=>cena(c),cena:c=>{if(!c.includes(':'))throw Error('cena sem clima: '+c);if(/:(claro|mono)$/.test(c)&&cor.lum(p.m)<.7)c+=':'+p.m.slice(1);const f=c.replace(/:/g,'-')+'.svg';arteUsada.add(c);return `<img class="cena" src="arte/${f}" alt="" draggable="false">`},
retrato:(s,f)=>retrato(s,{f:f&&nc(f),r:[p.m,p.a,p.t][s%3]}),
arte:q=>{if(Array.isArray(q))return x.obj(q);if(typeof q==='object')return x.ui(q);if(/^r:/.test(q))return x.retrato(+q.slice(2));if(C[q.split(':')[0]])return x.cena(q);return x.obj([q])},
ciclo:i=>[p.s,p.m,p.a,p.t][i%4],
tom:(c,baixo)=>{const k=CLIMAS[c.split(':')[1]],esc=/^(espaco|aurorab|palco|garagem|bar|adega)/.test(c);return !esc&&cor.lum(cor.mis(k.s1,k.s2,.35))>(baixo?.42:.34)?(baixo?'#101014':k.k):'#ffffff'},
partes:c=>{const s=cena(c),i=s.search(/<g data-p="\.(3|4)/);return i<0?[s,'']:[s.slice(0,i)+'</svg>',s.slice(0,s.indexOf('>')+1)+s.slice(i)]},
cabe0:t=>`style="font-size:min(${(92/(t.length*lt[8])).toFixed(1)}vw,60vh)"`}
const usados=[],sec=d.s.map(([n,o={},tom='f'],i)=>{const m=M[n];if(!m)throw Error(d.slug+': módulo '+n);if(!usados.includes(n))usados.push(n);tomAgora=tom;primeira=i===0;x.n=i+1
if(n==='rasgo'){const v=j=>{const z=d.s[j];return z?T[z[2]||'f'].f:p.f};o={...o,de:v(i-1),pa:v(i+1)}}
if(o.i&&n!=='monte')o={...o,i:o.i.map(q=>q&&q.f&&typeof q.f==='string'&&q.f.length<2?{...q,f:nc(q.f)}:q)}
let h=m.html(o,x);if(tom!=='f')h=h.replace('class="',`class="tom-${tom} `);if(!/^<\w+[^>]* id=/.test(h))h=h.replace(/^<(\w+)/,`<$1 id="s${i+1}"`)
if(i===0)h=h.replace(/^(<section[^>]*>)/,`$1<header class="topo"><a href="#topo">${d.nome}</a><nav aria-label="Principal">${(d.menu||[]).map(q=>{const [t,a]=q.split('#');return `<a href="#s${a}">${t}</a>`}).join('')}<a class="ir" href="#fim">${d.ir||'Contato'}</a></nav></header>`)
return `<!-- ${i+1}. ${NM[n][0]}${m.ef.length?' ('+(en?'effect ':'efeito ')+m.ef.join(', ')+')':''} -->\n${h}`})
const tomUsado=[...new Set(d.s.map(q=>q[2]||'f'))].filter(t=>t!=='f'),ef=[...new Set(usados.flatMap(n=>M[n].ef))].sort(),temUi=sec.some(s=>s.includes('class="ui"'))

const raio=d.raio??14
const css=`:root{${vars(T.f)};--dis:${lt[0]};--peso:${lt[1]};--larg:${lt[2]};--caixa:${lt[3]};--esp:${lt[4]};--alt:${lt[5]};--esc:${lt[6]};--esc3:${lt[7]};--corpo:${lt[9]};--r:${raio}px;--rb:${raio>8?'99px':raio+'px'}}`+tomUsado.map(t=>`\n.tom-${t}{${vars(T[t])}}`).join('')+(temUi?'\n'+UI.css:'')+usados.map(n=>`\n/* ${NM[n][0]} */\n${M[n].css}`).join('')
const js=usados.filter(n=>M[n].js).map(n=>`// ${NM[n][0]}\n${M[n].js}`).join(';\n')
const meta={g:d.g,nome:d.nome,area:d.area,tipo:d.tipo||(en?'page':'página'),ideia:d.ideia,cores:{fundo:p.f,texto:p.t,marca:p.m,detalhe:p.a,superficie:p.s},letra:en?Object.entries(EN.letras).reduce((q,[a,b])=>q.replace(a,b),lt[10]):lt[10],secoes:d.modulos,efeitos:ef}
const fim=`<!DOCTYPE html>
<html lang="${en?'en':'pt-BR'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${d.nome}: ${d.area}</title>
<meta name="description" content="${d.ideia.replace(/"/g,'&quot;')}">
<!--modelo ${JSON.stringify(meta)}-->
<link rel="alternate" hreflang="${en?'pt-BR':'en'}" href="${en?'../':'en/'}${d.slug}.html">
<link rel="stylesheet" href="base/base.css">${d.g==='assiste'?'\n<link rel="stylesheet" href="base/filme.css">':''}
<style>
${css}
</style></head><body id="topo">
${sec.join('\n')}
<script src="base/base.js"></script>${d.g==='assiste'?'\n<script src="base/filme.js"></script>':''}
<script>
${js}
</script>
</body></html>
`
const nota='Marca inventada para estudo de design.',outra=en?`<a href="../${d.slug}.html" hreflang="pt-BR" lang="pt-BR">Português</a>`:`<a href="en/${d.slug}.html" hreflang="en" lang="en">English</a>`
let r=fim.split(nota).join(nota+' '+outra);if(en){for(const [a,b] of EN.fixos)r=r.split(a).join(b);r=r.replace(/(src|href)="(arte|base)\//g,'$1="../$2/')}
r=r.replace(/\{\{([^~{}]*)~([^{}]*)\}\}/g,(_,a,b)=>en?b:a);if(en)r=r.replace(/url\((['"]?)arte\//g,'url($1../arte/')
return r}
// Componentes e filmes: cada peça traz o próprio CSS, HTML e JS e entra como se fosse um módulo de uma seção só
function peca(p){const k='#'+p.slug,{css,js,html,...d}=p;M[k]={ef:p.ef||[],css,js:js||'',html:(o,x)=>`<main class="${p.classe||'pc'}">${html(x).replace(/(<h1[^>]*>)([\s\S]*?)(<\/h1>)/g,(m,a,b,c)=>a+b.replace(/\|/g,'<br>')+c)}</main>\n<footer class="pe"><b>${lingua(p.nome,x.en)}</b><span>${lingua(p.dica,x.en)}</span><span class="nota-fim">Marca inventada para estudo de design.</span></footer>`};NOMES[k]=[p.nome,''];EN.nomes[k]=[p.nome,''];return {tipo:'componente~component',...d,s:[[k]]}}
const lePasta=n=>{const c=path.join(F,n);return fs.existsSync(c)?fs.readdirSync(c).filter(f=>f.endsWith('.cjs')).sort().flatMap(f=>require(path.join(c,f))):[]}
const leTodos=()=>[...lePasta('marcas'),...lePasta('pecas').map(peca),...lePasta('filmes').map(f=>peca(require('./fonte/filme.cjs').filme(f)))]
module.exports={leTodos,monta,lingua,EN,M,NOMES,LETRAS,arteUsada}
if(require.main===module){
const todos=leTodos()
const rep=todos.map(d=>d.slug).filter((s,i,a)=>a.indexOf(s)!==i);if(rep.length)throw Error('slug repetido: '+rep)
fs.mkdirSync(path.join(D,'en'),{recursive:true});const so=process.argv.slice(2);let kb=0,n=0;const err=[]
for(const [i,d] of todos.entries()){try{if(so.length&&!so.includes(d.slug))continue;const h=monta(d,i,todos);fs.writeFileSync(path.join(D,d.slug+'.html'),h);fs.writeFileSync(path.join(D,'en',d.slug+'.html'),monta(d,i,todos,1));kb+=h.length/1024;n++;if(process.env.FALTA){const v=[];(function a(q,k){typeof q==='string'?/[a-zà-ú]{3,} |[ãçõáéíóúâê]/.test(q)&&!q.includes('~')&&v.push(q):q&&typeof q==='object'&&Object.values(q).forEach(z=>a(z))})({...d,nome:''});if(v.length)console.log('sem inglês',d.slug,v)}}catch(e){err.push(d.slug+': '+e.message)}}
fs.mkdirSync(path.join(D,'arte'),{recursive:true});for(const c of arteUsada){zera();const [cn,ck,cx]=c.split(':');fs.writeFileSync(path.join(D,'arte',c.replace(/:/g,'-')+'.svg'),cena(cn+':'+ck,cx?{x:'#'+cx}:{}).replace('<svg class="cena"','<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"').replace(' preserveAspectRatio="xMidYMid slice" aria-hidden="true"',''))}
console.log(`${n} modelos, ${Math.round(kb/Math.max(1,n))} KB em média, ${arteUsada.size} cenas`);if(err.length){console.log(err.join('\n'));process.exitCode=1}}
