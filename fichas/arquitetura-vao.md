# Vão

Escritório de arquitetura. Página, marca inventada para estudo de design.

Uma porta abre na parede branca; atrás dela, a casa pronta.

- Página viva: https://studio.enriquefernandes.com/modelos/arquitetura-vao.html
- Código: `modelos/arquitetura-vao.html`
- English: `fichas/en/arquitetura-vao.md`

## Cores

- fundo: `#e8e6e1`
- texto: `#1c1c1a`
- marca: `#b5491f`
- detalhe: `#9aa39a`
- superfície: `#d9d7d2`

## Letra

Títulos: Host Grotesk 300, corpo: Host Grotesk, cantos de 0px.

## Seções, em ordem

1. **Janela que cresce.** Uma forma recortada mostra um pedaço da cena e cresce até tomar a tela. "O vazio também se projeta" Efeito: 03 Janela que cresce até a tela inteira.
2. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Parede boa é a que não precisou existir" Efeito: 17 Texto que sai do desfoque.
3. **Lista grande com imagem.** Nomes enormes; a imagem segue o cursor. "Obras" Efeito: 23 Lista grande com foto no cursor.
4. **Comparador antes e depois.** Uma linha arrastável divide as duas versões. "Linha e concreto" Efeito: 15 Feixe que transforma.
5. **Números que rolam.** Números grandes que contam ao aparecer. Efeito: 21 Números que rolam.
6. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Três cuidados" Efeito: 30 Faixa de fotos que abre.
7. **Chamada com quadro.** Chamada grande ao lado de uma cena. "Traga o terreno"

## Efeitos

- **03 Janela que cresce até a tela inteira** (`efeitos/03-mascara-que-cresce.html`): clip-path com cantos arredondados vai do tamanho pequeno até zero margem, enquanto as duas metades do título se afastam e a imagem recua de 1,25 para 1.
- **15 Feixe que transforma** (`efeitos/15-varredura.html`): Duas versões da mesma imagem, uma por cima da outra. A de cima é cortada por clip-path na posição de um feixe claro. Dá para arrastar também.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **21 Números que rolam** (`efeitos/21-odometro.html`): Cada algarismo é uma coluna de 0 a 9 que desliza. As da direita demoram um pouco mais para parar, cerca de 1 s no total.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.

## Parecidos

- [Pilares](advocacia-pilares.md): escritório de advocacia. Uma coluna de pedra se abre em quatro partes, uma para cada área do direito.
- [Mirante](imoveis-mirante.md): imóveis de alto padrão. Um arco recorta o pôr do sol e cresce até ocupar a tela.
- [Farol](carro-farol.md): automóveis de luxo. Tela preta, um farol redondo se abre como íris e revela o carro.
- [Derme](clinica-derme.md): clínica de pele. Um arco cresce até virar a sala, com texto franco no lugar de promessa.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
