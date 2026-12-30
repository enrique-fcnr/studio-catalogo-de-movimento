// Monta a skill do Claude: junta skill/efeitos-site com o catálogo e grava em uma pasta.
//   node monta-skill.cjs <pasta de saída>
const fs = require('fs'), path = require('path'), D = __dirname, O = path.resolve(process.argv[2] || 'saida/efeitos-site')
const C = JSON.parse(fs.readFileSync(path.join(D, 'dados', 'catalogo.json'), 'utf8')), S = path.join(D, 'skill', 'efeitos-site')
const NOTA = { Cursor: ' (no celular, cada um precisa de alternativa por toque)', 'Canvas e WebGL': ' (pesados: um por site, no máximo dois)', 'Novidades da plataforma': ' (sem suporte, mostram o estado final)' }
const grupos = [...new Set(C.efeitos.map(e => e.grupo[0]))]
const tabela = grupos.map(g => `${g}${NOTA[g] || ''}\n\n| Nº | Efeito | Quando usar |\n| --- | --- | --- |\n${C.efeitos.filter(e => e.grupo[0] === g).map(e => `| ${e.id} | ${e.nome[0]} | ${e.quando[0].replace(/\|/g, '/')} |`).join('\n')}\n`).join('\n')
fs.mkdirSync(O, { recursive: true })
fs.cpSync(S, O, { recursive: true })
fs.writeFileSync(path.join(O, 'SKILL.md'), fs.readFileSync(path.join(S, 'SKILL.md'), 'utf8').replace('§EFEITOS§\n', () => tabela + '\n'))
fs.copyFileSync(path.join(D, 'busca.cjs'), path.join(O, 'scripts', 'busca.cjs'))
for (const p of ['efeitos', 'fichas', 'modelos/arte', 'modelos/base']) fs.cpSync(path.join(D, p), path.join(O, 'catalogo', p), { recursive: true })
fs.mkdirSync(path.join(O, 'catalogo', 'dados'), { recursive: true })
fs.copyFileSync(path.join(D, 'dados', 'catalogo.json'), path.join(O, 'catalogo', 'dados', 'catalogo.json'))
for (const f of fs.readdirSync(path.join(D, 'modelos')).filter(f => f.endsWith('.html'))) fs.copyFileSync(path.join(D, 'modelos', f), path.join(O, 'catalogo', 'modelos', f))
console.log('skill em', path.basename(O))
