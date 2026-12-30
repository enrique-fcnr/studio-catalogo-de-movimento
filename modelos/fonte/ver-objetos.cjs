const {obj,O}=require('./objetos.cjs');const cs=[['#e4572e','#ffd23f'],['#2f5bff','#ff8fa3'],['#1f9d6b','#ffe08a'],['#7a3ff2','#7cf0c5'],['#d6336c','#ffd166'],['#c98a3a','#2b6cb0']]
require('fs').writeFileSync(__dirname+'/../base/t.html','<meta charset=utf8><style>body{margin:8px;background:#e9e6df;display:grid;grid-template-columns:repeat(15,1fr);gap:6px;font:10px Arial;text-align:center}svg{width:100%}</style>'+Object.keys(O).map((k,i)=>`<div>${obj(k,{c:cs[i%6][0],a:cs[i%6][1],n:'BRISA'})}${k}</div>`).join(''))
console.log(Object.keys(O).length,'objetos')
