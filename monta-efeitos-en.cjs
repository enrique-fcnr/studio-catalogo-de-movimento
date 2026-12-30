// Gera efeitos/en/01 a 46 a partir de efeitos/ e dados/efeitos-en.txt. Avisa se alguma frase do dicionário não existe mais no arquivo.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, 'efeitos')
const GRUPOS = { Rolagem: 'Scroll', Texto: 'Text', Cursor: 'Cursor', Interface: 'Interface', 'Canvas e WebGL': 'Canvas and WebGL', 'Novidades da plataforma': 'New on the web' }
const dic = {}; let k = ''
for (const l of fs.readFileSync(path.join(__dirname, 'dados', 'efeitos-en.txt'), 'utf8').split(/\r?\n/)) {
  if (!l || l.startsWith('# ')) continue
  if (l[0] === '#') { dic[k = l.slice(1)] = { p: [] }; continue }
  const m = l.match(/^([nqc]) (.*)$/)
  if (m && !l.includes(' => ')) dic[k][m[1]] = m[2]
  else { const [a, b] = l.split(' => '); dic[k].p.push([a, a.includes("'") ? b : b.replace(/(\p{L})'(\p{L})/gu, '$1’$2')]) } // apóstrofo curvo: o reto fecharia o texto no código
}
let faltas = 0, feitos = 0
fs.mkdirSync(path.join(D, 'en'), { recursive: true })
for (const f of fs.readdirSync(D).filter(f => /^\d\d-.*\.html$/.test(f))) {
  const t = dic[f.slice(0, 2)]
  if (!t) continue
  let s = fs.readFileSync(path.join(D, f), 'utf8')
  const m = s.match(/<!--efeito (\{.*?\})-->/), e = JSON.parse(m[1])
  s = s.replace(m[0], '\u0000').replace('lang="pt-BR"', 'lang="en"').split(e.n + '<').join(t.n + '<')
  for (const [a, b] of dic['*'].p) s = s.split(a).join(b)
  for (const [a, b] of t.p) { if (!s.includes(a)) { console.log(f, 'não achei:', a); faltas++ } s = s.split(a).join(b) }
  s = s.replace('\u0000', () => '<!--efeito ' + JSON.stringify({ ...e, n: t.n, g: GRUPOS[e.g] || e.g, q: t.q, c: t.c }) + '-->')
  const sobra = s.replace(/<!--[\s\S]*?-->/g, '').match(/[^\n"'`<>]{0,18}(?:[ãõçáéíóúâêôà]|\b(?:não|para|com|uma|quando|cada|seu|sua|você)\b)[^\n"'`<>]{0,18}/g)
  if (sobra && process.env.SOBRA) console.log(f, 'sobrou:', sobra.slice(0, 6))
  fs.writeFileSync(path.join(D, 'en', f), s); feitos++
}
console.log(`${feitos} efeitos em inglês, ${faltas} frases sem par`)
