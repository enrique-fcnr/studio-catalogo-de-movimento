#!/usr/bin/env node
// Procura nos 169 modelos e nos 69 efeitos do catálogo.
//   node busca.cjs padaria                        por palavra: área, ideia, letra, seção ou efeito
//   node busca.cjs serifa mapa --tipo pagina      todas as palavras; tipo: pagina, componente ou video
//   node busca.cjs --efeito 57 --max 3            modelos que usam um efeito
//   node busca.cjs --efeitos rolagem              lista os efeitos (filtro opcional)
//   node busca.cjs --areas                        lista os 169 modelos em uma linha cada
//   node busca.cjs bakery --en                    busca e responde em inglês
const fs = require('fs'), path = require('path')
const raiz = [__dirname, path.join(__dirname, '..', 'catalogo')].find(p => fs.existsSync(path.join(p, 'dados', 'catalogo.json')))
const C = JSON.parse(fs.readFileSync(path.join(raiz, 'dados', 'catalogo.json'), 'utf8'))
const limpo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const op = {}, palavras = [], args = process.argv.slice(2)
for (let i = 0; i < args.length; i++) {
  const a = args[i]
  if (['--en', '--areas', '--efeitos'].includes(a)) op[a.slice(2)] = true
  else if (a.startsWith('--')) op[a.slice(2)] = args[++i]
  else palavras.push(...limpo(a).split(/\s+/))
}
const L = op.en ? 1 : 0, t = (a, b) => L ? b : a, p = L ? 'en/' : '', ef = id => C.efeitos.find(e => e.id === id)
const vazias = 'de da do para com em um uma site pagina the a for of with'.split(' ')
const termos = palavras.filter(w => w.length > 1 && !vazias.includes(w))
if (op.efeitos) {
  const l = C.efeitos.filter(e => termos.every(w => limpo([e.nome[L], e.grupo[L], e.quando[L], e.como[L], ...e.etiquetas].join(' ')).includes(w)))
  console.log(l.map(e => `${e.id} ${e.nome[L]} [${e.grupo[L]}]\n   ${e.quando[L]}\n   efeitos/${p}${e.arquivo}`).join('\n') || t('Nada encontrado.', 'Nothing found.'))
  process.exit()
}
if (op.areas) { console.log(C.modelos.map(m => `${m.slug}: ${m.area[L]} (${m.tipo[L]})`).join('\n')); process.exit() }
const achados = C.modelos
  .filter(m => (!op.tipo || limpo(m.tipo[0]) === limpo(op.tipo) || limpo(m.tipo[1]) === limpo(op.tipo)) && (!op.efeito || m.efeitos.includes(String(op.efeito).padStart(2, '0'))))
  .map(m => {
    const area = limpo(m.nome + ' ' + m.slug + ' ' + m.area[L]), tudo = limpo([area, m.ideia[L], m.letra[L], m.quando?.[L] || '', m.vizinhas || '', ...m.secoes.flatMap(([k, f]) => [C.modulos[k].nome[L], f ? f[L] : '']), ...m.efeitos.map(i => ef(i).nome[L])].join(' '))
    return { m, bate: termos.filter(w => tudo.includes(w)).length, nota: termos.reduce((n, w) => n + (area.includes(w) ? 3 : 0) + (m.vizinhas && (' ' + m.vizinhas + ' ').includes(' ' + w + ' ') ? 2 : 0) + (tudo.includes(w) ? 2 : 0), 0) }
  })
  .filter(x => !termos.length || x.bate).sort((a, b) => b.nota - a.nota)
const completos = achados.filter(x => x.bate === termos.length), lista = completos.length ? completos : achados, max = +(op.max || 5)
if (!lista.length) console.log(t('Nada encontrado. Veja todas as áreas com --areas e escolha as mais próximas do assunto.', 'Nothing found. List every field with --areas and pick the closest ones.'))
else {
  if (termos.length > 1 && !completos.length) console.log(t('Nenhum modelo tem todas as palavras; estes têm parte delas.\n', 'No model has every word; these have some of them.\n'))
  for (const { m } of lista.slice(0, max)) console.log(`${m.nome} (${m.tipo[L]}: ${m.area[L]})\n  ${m.ideia[L]}\n  ${t('cores', 'colors')}: ${m.cores.slice(0, 4).join(' ')} | ${t('letra', 'type')}: ${m.letra[L]}${m.secoes.length ? `\n  ${t('seções', 'sections')}: ${m.secoes.map(s => C.modulos[s[0]].nome[L]).join(' > ')}` : ''}\n  ${t('efeitos', 'effects')}: ${m.efeitos.map(i => i + ' ' + ef(i).nome[L]).join(', ') || '-'}\n  ${t('ficha', 'sheet')}: fichas/${p}${m.slug}.md | ${t('código', 'code')}: modelos/${p}${m.slug}.html\n`)
  if (lista.length > max) console.log(t(`Mais ${lista.length - max}. Use --max ${lista.length} para ver todos.`, `${lista.length - max} more. Use --max ${lista.length} to see them all.`))
}
