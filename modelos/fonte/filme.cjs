// Ajudas para escrever filmes. Cada cena: c(duração em ms, html, {b: fundo, c: texto, id, x: quanto a próxima entra antes do fim, s: estilo})
// a duração se chama --tp porque --t já é a cor do texto da página
const st=o=>Object.entries(o).map(([k,v])=>`--${k==='t'?'tp':k}:${v}`).join(';')
const S='<svg class="S" viewBox="0 0 28 36" aria-hidden="true"><path d="M3 2v26l7-6 4 11 5-2-4-11h9z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>'
function filme(f){const {cenas,...r}=f;return {...r,g:'assiste',dica:'Espaço pausa. Arraste a barra para voltar~Space pauses. Drag the bar to go back',css:f.css||'/* sem estilo próprio */',html:x=>{
const l=t=>t.includes('~')?t.split('~')[x.en]:t
const h={x,l,seta:(q,s,e='')=>`<div class="seta a" style="${st(q)};${s}">${S}</div>${e}`,
c:(d,html,o={})=>`<section${o.id?` id="${o.id}"`:''} data-d="${d}"${o.x?` data-x="${o.x}"`:''} style="${o.b?`--b:${o.b};`:''}${o.c?`--c:${o.c};`:''}${o.s||''}">${html}</section>`,
// pal: palavras que sobem uma a uma; let: letra por letra; dig: texto digitado
pal:(t,q=0,p=.09,o={})=>'<span>'+l(t).split(' ').map((w,i)=>`<span class="ms"><span class="a w" style="--q:${(q+i*p).toFixed(3)}s;${st(o)}">${w}</span></span>`).join(' ')+'</span>',
let:(t,q=0,p=.05,o={})=>{let i=-1;return '<span>'+l(t).split(' ').map(u=>{i++;return '<span style="display:inline-block;white-space:nowrap">'+[...u].map((w,k)=>{const n=i+k;return `<span class="a w" style="--q:${(q+n*p).toFixed(3)}s;--i:${n};${st({n:'nasce',...o})}">${w}</span>`}).join('')+(i+=u.length-1,'')+'</span>'}).join(' ')+'</span>'},
dig:(t,q=0,p=.06,cur=1)=>`<span class="dg">${[...l(t)].map((w,i)=>`<i style="--q:${(q+i*p).toFixed(3)}s">${w===' '?'&nbsp;':w}</i>`).join('')}</span>${cur?'<b class="cur"></b>':''}`,
a:(html,o={},s='',cl='')=>`<div class="a ${cl}" style="${st(o)};${s}">${html}</div>`,
nav:(html,o,s)=>`<div class="nv a" style="${st(o)};${s}"><div class="bar"><i></i><i></i><i></i></div>${html}</div>`,
// pix: desenho de pixels a partir de linhas de texto; cada letra é uma cor
pix:(rows,cores)=>`<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" style="width:100%;height:100%">${rows.flatMap((r,y)=>[...r].map((k,i)=>cores[k]?`<rect x="${i}" y="${y}" width="1.02" height="1.02" fill="${cores[k]}"/>`:'')).join('')}</svg>`}
return `<h1 class="so-leitor">${x.nome}</h1><div class="fm" role="img" aria-label="${l(f.ideia).replace(/"/g,'&quot;')}">${cenas(h,x).join('\n')}</div><div class="fc"><button></button><input type="range" min="0" step="10" value="0" aria-label="${x.en?'Film position':'Posição do filme'}"><span></span></div>`}}}
module.exports={filme,st}
