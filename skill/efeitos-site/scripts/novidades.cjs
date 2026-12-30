#!/usr/bin/env node
// Suporte atual nos navegadores (webstatus.dev) e versões atuais das bibliotecas (npm).
//   node novidades.cjs                 lista curta do que interessa a sites imersivos
//   node novidades.cjs webgpu anchor   procura recursos pelo nome
const alvo = process.argv.slice(2).map(x => x.toLowerCase())
const curta = ['scroll-driven-animations', 'scroll-triggered-animations', 'view-transitions', 'cross-document-view-transitions', 'view-transitions-element-scoped', 'anchor-positioning', 'starting-style', 'popover', 'sibling-count', 'container-scroll-state-queries', 'shape-function', 'corner-shape', 'text-box', 'text-wrap-pretty', 'interpolate-size', 'if', 'random-function', 'customizable-select', 'scroll-markers', 'speculation-rules', 'webgpu', 'webcodecs', 'grid-lanes']
const libs = ['three', '@react-three/fiber', '@react-three/drei', 'gsap', 'lenis', 'motion', 'next', 'react', 'astro', 'vite', 'tailwindcss']
const pega = async u => { const r = await fetch(u, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(r.status + ' em ' + u); return r.json() }
const nome = { widely: 'pode usar', newly: 'recente, em todos', limited: 'parcial, com reserva' }
;(async () => {
  const linhas = async q => (await pega('https://api.webstatus.dev/v1/features?page_size=25&q=' + encodeURIComponent(q))).data
  const buscas = alvo.length ? alvo : curta.map(i => 'id:' + i)
  const res = await Promise.allSettled(buscas.map(linhas)), vistos = new Set()
  console.log('Navegadores (recurso | situação | desde | Chrome, Firefox, Safari)')
  res.forEach((r, n) => {
    if (r.status === 'rejected') return console.log('  falhou:', buscas[n], r.reason.message)
    for (const f of r.value) {
      if (vistos.has(f.feature_id) || (!alvo.length && f.feature_id !== curta[n])) continue
      vistos.add(f.feature_id); const v = b => f.browser_implementations?.[b]?.version || 'não'
      console.log(`  ${f.feature_id} | ${nome[f.baseline?.status] || '?'} | ${f.baseline?.low_date || '-'} | ${v('chrome')}, ${v('firefox')}, ${v('safari')}`)
    }
  })
  if (alvo.length) return
  console.log('\nBibliotecas (versão | data)')
  for (const r of await Promise.allSettled(libs.map(async l => { const j = await pega('https://registry.npmjs.org/' + l), v = j['dist-tags'].latest; return `  ${l} ${v} | ${j.time[v].slice(0, 10)}` }))) console.log(r.value || '  falhou: ' + r.reason.message)
})().catch(e => { console.error('Não deu para consultar:', e.message); process.exit(1) })
