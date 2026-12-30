# Vitral

Portfólio de web designer. Página, marca inventada para estudo de design.

Páginas em volta do título como cacos de vidro colorido, girando com a rolagem.

- Página viva: https://studio.enriquefernandes.com/modelos/portfolio-vitral.html
- Código: `modelos/portfolio-vitral.html`
- English: `fichas/en/portfolio-vitral.md`

## Cores

- fundo: `#ff6a2b`
- texto: `#1a0f0a`
- marca: `#1a0f0a`
- detalhe: `#ffe3c2`
- superfície: `#ff8a55`

## Letra

Títulos: EB Garamond 700, corpo: DM Sans, cantos de 14px.

## Seções, em ordem

1. **Roda de cartões.** Cartões giram em volta do título conforme a rolagem. "Sites que deixam a luz passar" Efeito: 50 Roda de cartões.
2. **Cartões que se empilham.** Cada cartão cobre o anterior, que recua um pouco. "Casos" Efeito: 06 Cartões que se empilham.
3. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Primeiro a ideia, depois o pixel" Efeito: 17 Texto que sai do desfoque.
4. **Linha que guia.** Uma linha se desenha e passa por cada parada. "Do e-mail ao ar" Efeito: 10 Linha que se desenha e guia.
5. **Grade solta.** Imagens de tamanhos diferentes, com espaço entre elas. "Cacos"
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Uma vaga por mês" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **06 Cartões que se empilham** (`efeitos/06-cartoes-empilham.html`): position: sticky faz o trabalho. O script só encolhe 5% e escurece o cartão que está ficando para trás, deixando uma beirada de 12 px à vista.
- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **50 Roda de cartões** (`efeitos/50-roda-de-cartoes.html`): Os cartões ficam presos numa roda cujo centro está abaixo da tela. A rolagem gira a roda em passos que assentam: a volta é contínua, mas passa por uma curva que freia em cada cartão.

## Parecidos

- [Ravi](portfolio-ravi.md): portfólio de programador. Dois cursores montam a página na sua frente: selecionam, preenchem e digitam.
- [Verniz](esmalteria-verniz.md): esmalteria. Leque de cores que abre na mão e um vidro de esmalte para cada humor.
- [Escuna](nautica-escuna.md): passeios de barco. A câmera passa por mares diferentes e a rota se desenha de ilha em ilha.
- [Rumo](viagem-rumo.md): agência de viagens. A janela do avião cresce até virar o destino. Depois, um globo com rotas e o roteiro na mão.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
