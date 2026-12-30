// Texto da ficha de um modelo, em Markdown. Usado pela página (botão "Copiar ficha") e por monta.cjs (pasta fichas/).
// C = catálogo (dados/catalogo.js), m = modelo, l = 0 português, 1 inglês
(function (raiz) {
  const T = {
    pt: { marca: 'marca inventada para estudo de design', viva: 'Página viva', codigo: 'Código', outra: 'English', quando: 'Quando usar', gesto: 'Gesto', cores: 'Cores', papeis: ['fundo', 'texto', 'marca', 'detalhe', 'superfície'], letra: 'Letra', titulos: 'Títulos', corpo: 'corpo', cantos: 'cantos de', secoes: 'Seções, em ordem', efeito: 'Efeito', efeitos: 'Efeitos', como: 'como', parecidos: 'Parecidos', nota: 'Caminhos a partir da raiz do catálogo' },
    en: { marca: 'made-up brand for design study', viva: 'Live page', codigo: 'Code', outra: 'Português', quando: 'When to use', gesto: 'Gesture', cores: 'Colors', papeis: ['background', 'text', 'brand', 'accent', 'surface'], letra: 'Type', titulos: 'Headings', corpo: 'body', cantos: 'corners of', secoes: 'Sections, in order', efeito: 'Effect', efeitos: 'Effects', como: 'how', parecidos: 'Similar', nota: 'Paths from the catalog root' }
  }
  const SITE = 'https://studio.enriquefernandes.com/'
  const maiuscula = s => s[0].toUpperCase() + s.slice(1)
  const ficha = (C, m, l) => {
    const t = T[l ? 'en' : 'pt'], ef = id => C.efeitos.find(e => e.id === id), p = l ? 'en/' : '', q = l ? '' : 'en/'
    const arq = e => `efeitos/${p}${e.arquivo}`, r = []
    r.push(`# ${m.nome}`, '', `${maiuscula(m.area[l])}. ${maiuscula(m.tipo[l])}, ${t.marca}.`, '', m.ideia[l], '')
    r.push(`- ${t.viva}: ${SITE}modelos/${p}${m.slug}.html`, `- ${t.codigo}: \`modelos/${p}${m.slug}.html\``, `- ${t.outra}: \`fichas/${q}${m.slug}.md\``)
    if (m.quando) r.push(`- ${t.quando}: ${m.quando[l]}`)
    if (m.gesto) r.push(`- ${t.gesto}: ${m.gesto[l]}`)
    r.push('', `## ${t.cores}`, '', ...m.cores.map((c, n) => `- ${t.papeis[n]}: \`${c}\``))
    r.push('', `## ${t.letra}`, '', `${t.titulos}: ${m.letra[l]}, ${t.corpo}: ${m.corpo}, ${t.cantos} ${m.raio}px.`)
    if (m.secoes.length) {
      r.push('', `## ${t.secoes}`, '')
      m.secoes.forEach(([k, frase], n) => {
        const x = C.modulos[k], e = x.efeitos.map(ef)
        r.push(`${n + 1}. **${x.nome[l]}.** ${x.como[l]}${frase ? ` "${frase[l]}"` : ''}${e.length ? ` ${t.efeito}: ${e.map(z => z.id + ' ' + z.nome[l]).join(', ')}.` : ''}`)
      })
    }
    if (m.efeitos.length) r.push('', `## ${t.efeitos}`, '', ...m.efeitos.map(ef).map(e => `- **${e.id} ${e.nome[l]}** (\`${arq(e)}\`): ${e.como[l]}`))
    if (m.parecidos.length) r.push('', `## ${t.parecidos}`, '', ...m.parecidos.map(s => C.modelos.find(x => x.slug === s)).map(x => `- [${x.nome}](${x.slug}.md): ${x.area[l]}. ${x.ideia[l]}`))
    r.push('', `${t.nota}: ${SITE}`, '')
    return r.join('\n')
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { ficha, SITE }
  else raiz.FICHA = ficha
})(typeof window === 'undefined' ? globalThis : window)
