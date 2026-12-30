// Junta efeitos e modelos nos arquivos que a página, a busca e os agentes leem.
//   node monta.cjs          efeitos em inglês, catálogo, fichas, índices e llms.txt
//   node monta.cjs tudo     antes disso, gera de novo as 169 páginas de modelos/ a partir de modelos/fonte
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), D = __dirname
const { ficha, SITE } = require('./dados/ficha.js'), G = require('./modelos/monta-modelos.cjs')
const grava = (f, s) => { fs.mkdirSync(path.dirname(path.join(D, f)), { recursive: true }); fs.writeFileSync(path.join(D, f), s) }
if (process.argv[2] === 'tudo') console.log(execFileSync('node', ['modelos/monta-modelos.cjs'], { cwd: D, encoding: 'utf8' }).trim())
console.log(execFileSync('node', ['monta-efeitos-en.cjs'], { cwd: D, encoding: 'utf8' }).trim())

// ---------- efeitos ----------
const codigo = [{}, {}], cab = (f, l) => {
  const s = fs.readFileSync(path.join(D, 'efeitos', l ? 'en' : '', f), 'utf8'), m = s.match(/<!--efeito (\{.*?\})-->/)
  if (!m) throw new Error(f + ' está sem a linha <!--efeito {...}-->')
  codigo[l][f.slice(0, 2)] = s
  return JSON.parse(m[1])
}
const efeitos = fs.readdirSync(path.join(D, 'efeitos')).filter(f => f.endsWith('.html')).sort().map(f => {
  const p = cab(f, 0), i = cab(f, 1)
  return { id: f.slice(0, 2), arquivo: f, nome: [p.n, i.n], grupo: [p.g, i.g], uso: p.a, quando: [p.q, i.q], como: [p.c, i.c], etiquetas: p.t }
})

// ---------- modelos ----------
const par = v => typeof v === 'string' ? [G.lingua(v, 0), G.lingua(v, 1)] : null
const limpa = v => v && v.map(s => s.replace(/\*/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim())
const TIPO = { filme: ['vídeo', 'video'], peca: ['componente', 'component'] }, modulos = {}
const corpo = f => /Host/.test(f) ? 'Host Grotesk' : 'DM Sans'
const pagina = f => JSON.parse(fs.readFileSync(path.join(D, 'modelos', f), 'utf8').match(/<!--modelo (\{.*?\})-->/)[1])
const modelos = G.leTodos().map(d => {
  const meta = pagina(d.slug + '.html'), en = pagina('en/' + d.slug + '.html'), avulso = d.s[0][0][0] === '#'
  const secoes = avulso ? [] : d.s.map(([k, o = {}]) => {
    if (!modulos[k]) { const a = G.NOMES[k], b = G.EN.nomes[k]; modulos[k] = { nome: [a[0], b[0]], como: [a[1], b[1]], efeitos: G.M[k].ef } }
    const frase = limpa(par([o.t, o.h, o.f, o.rot].find(x => typeof x === 'string')))
    return frase && frase[0] ? [k, frase] : [k]
  })
  return {
    slug: d.slug, nome: d.nome, tipo: TIPO[d.slug.split('-')[0]] || ['página', 'page'], area: par(d.area), ideia: par(d.ideia),
    ...(d.q ? { quando: par(d.q) } : {}), ...(d.dica ? { gesto: par(d.dica) } : {}),
    cores: Object.values(meta.cores), letra: [meta.letra, en.letra], corpo: corpo(G.LETRAS[d.letra][9]), raio: d.raio ?? 14, secoes, efeitos: meta.efeitos
  }
})
// parecidos: efeitos em comum (os raros valem mais), mesma letra e mesmo clima de cor
const uso = {}; modelos.forEach(m => m.efeitos.forEach(e => { uso[e] = (uso[e] || 0) + 1 }))
const luz = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255); return .3 * r + .59 * g + .11 * b }
modelos.forEach(m => {
  m.parecidos = modelos.filter(x => x !== m).map(x => [x.slug, x.efeitos.filter(e => m.efeitos.includes(e)).reduce((s, e) => s + 6 / Math.sqrt(uso[e]), 0) + (x.letra[0] === m.letra[0] ? 1 : 0) + (x.tipo[0] === m.tipo[0] ? 1.5 : 0) + (luz(x.cores[0]) < .3 === luz(m.cores[0]) < .3 ? .6 : 0) + (x.area[0].split(' ')[0] === m.area[0].split(' ')[0] ? 3 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0])
})

// palavras vizinhas: "padaria" acha a confeitaria. Ficam em dados/sinonimos.json, por grupo
for (const [palavras, slugs] of Object.entries(JSON.parse(fs.readFileSync(path.join(D, 'dados', 'sinonimos.json'), 'utf8')))) for (const s of slugs) {
  const m = modelos.find(x => x.slug === s); if (!m) throw new Error('sinonimos.json cita um modelo que não existe: ' + s)
  m.vizinhas = (m.vizinhas ? m.vizinhas + ' ' : '') + palavras
}

// ---------- arquivos ----------
const C = { efeitos, modulos, modelos }, js = o => JSON.stringify(o).replace(/\u2028|\u2029/g, '').replace(/<\/script/g, '<\\/script')
grava('dados/catalogo.js', 'window.CATALOGO=' + js(C) + '\n')
grava('dados/codigo-pt.js', 'window.CODIGO_PT=' + js(codigo[0]) + '\n')
grava('dados/codigo-en.js', 'window.CODIGO_EN=' + js(codigo[1]) + '\n')
grava('dados/catalogo.json', '{\n"efeitos":[\n' + efeitos.map(e => JSON.stringify(e)).join(',\n') + '\n],\n"modulos":{\n' + Object.entries(modulos).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n},\n"modelos":[\n' + modelos.map(m => JSON.stringify(m)).join(',\n') + '\n]\n}\n')
for (const m of modelos) { grava(`fichas/${m.slug}.md`, ficha(C, m, 0)); grava(`fichas/en/${m.slug}.md`, ficha(C, m, 1)) }
const grupos = ['página', 'componente', 'vídeo'], T = { 'página': 'Pages', componente: 'Components', 'vídeo': 'Videos' }
grava('llms.txt', `# Catálogo de movimento, Enrique Fernandes (motion catalog)

> ${efeitos.length} web effects with ready-to-copy code and ${modelos.length} invented site models (${grupos.map(g => modelos.filter(m => m.tipo[0] === g).length + ' ' + T[g].toLowerCase()).join(', ')}), each with a text sheet. Built from scratch as inspiration for people and AI agents. Everything exists in Portuguese and English.

Start with the instructions for agents: ${SITE}AGENTS.en.md (English) or ${SITE}AGENTS.md (Português).
Machine-readable index: ${SITE}dados/catalogo.json
Portuguese sheets are at ${SITE}fichas/<slug>.md and Portuguese effects at ${SITE}efeitos/<file>.

## Effects

${efeitos.map(e => `- [${e.id} ${e.nome[1]}](${SITE}efeitos/en/${e.arquivo}): ${e.quando[1]}`).join('\n')}
${grupos.map(g => `\n## ${T[g]}\n\n${modelos.filter(m => m.tipo[0] === g).map(m => `- [${m.nome}](${SITE}fichas/en/${m.slug}.md): ${m.area[1]}. ${m.ideia[1]}`).join('\n')}`).join('\n')}
`)
console.log(`${efeitos.length} efeitos, ${modelos.length} modelos, ${modelos.length * 2} fichas, ${Math.round(fs.statSync(path.join(D, 'dados/catalogo.js')).size / 1024)} KB de catálogo`)
