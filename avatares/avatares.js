// Qual avatar aparece em cada parte da página.
// Para trocar ou incluir um: salve a imagem em WebP com fundo transparente nesta pasta e escreva o nome aqui.
// null deixa a parte sem avatar. texto: [português, inglês].
// "abertura" e "ritmo" têm olhos desenhados por cima da imagem atual; ao trocar uma dessas, ponha olhos: false.
// Em "sequencias", a lâmpada e os raios são camadas do mesmo tamanho da imagem; em outro avatar, remova as duas.
window.AVATARES = {
  abertura: { arquivo: 'boneco.webp', olhos: true, texto: ['Ilustração 3D de Enrique, de barba e moletom escuro, trabalhando no notebook', '3D illustration of Enrique, bearded, in a dark hoodie, working on a laptop'] },
  efeitos: { arquivo: 'boneco-artista.webp', texto: ['Enrique com pincel e paleta de tintas', 'Enrique with a brush and a paint palette'] },
  ranking: { arquivo: 'boneco-trofeu.webp', texto: ['Enrique andando com um troféu dourado no ombro', 'Enrique walking with a golden trophy on his shoulder'] },
  sequencias: { arquivo: 'boneco-ideia.webp', lampada: 'boneco-ideia-lampada.webp', raios: 'boneco-ideia-raios.webp', texto: ['Enrique sorrindo e apontando para uma lâmpada', 'Enrique smiling and pointing at a light bulb'] },
  ritmo: { arquivo: 'boneco-meditando.webp', olhos: true, texto: ['Enrique meditando de olhos fechados', 'Enrique meditating with his eyes closed'] },
  modelos: null
}
