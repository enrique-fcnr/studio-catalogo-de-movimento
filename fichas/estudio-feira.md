# Feira

Estúdio de criação. Página, marca inventada para estudo de design.

Um túnel de rótulos abre a página e você monta o pacote como quem escolhe fruta.

- Página viva: https://studio.enriquefernandes.com/modelos/estudio-feira.html
- Código: `modelos/estudio-feira.html`
- English: `fichas/en/estudio-feira.md`

## Cores

- fundo: `#fff6e3`
- texto: `#2b1a12`
- marca: `#e4572e`
- detalhe: `#2e7d4f`
- superfície: `#ffe7b8`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 18px.

## Seções, em ordem

1. **Túnel de imagens.** Imagens vêm do fundo na direção de quem olha, em volta do título. "Olha a marca fresquinha" Efeito: 13 Túnel de fotos.
2. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Monte sua sacola" Efeito: 58 Monte o seu.
3. **Mosaico de blocos.** Blocos de tamanhos diferentes com tela, objeto ou cena. "Na banca esta semana" Efeito: 33 Interface do produto funcionando.
4. **Texto que sai do desfoque.** Frase curta que entra em foco palavra por palavra. "Marca boa se pede pelo nome" Efeito: 17 Texto que sai do desfoque.
5. **Nome que troca o retrato.** Passar pelo nome troca o retrato com um corte. "Os quatro da banca" Efeito: 23 Lista grande com foto no cursor.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Leve três, pague três" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **13 Túnel de fotos** (`efeitos/13-tunel-de-fotos.html`): Os cartões têm Z diferente e a rolagem anda a câmera. Quem passa da tela volta para o fundo. A névoa vem da opacidade pela distância.
- **17 Texto que sai do desfoque** (`efeitos/17-texto-do-desfoque.html`): Cada letra vai de 12 px de desfoque e cor de destaque até nítida e na cor do texto, em 0,5 s, com 22 ms entre uma e outra. Umas 20 letras em transição ao mesmo tempo.
- **23 Lista grande com foto no cursor** (`efeitos/23-lista-com-foto.html`): A linha sob o cursor enche de cor e as anteriores esvaziam devagar, deixando um rastro de faixas. A foto segue o cursor com atraso e gira conforme a velocidade.
- **33 Interface do produto funcionando** (`efeitos/33-interface-viva.html`): Pedaços de tela feitos em HTML, cada um com um laço curto de 4 a 6 s. Só rodam quando estão à vista. Nada de print de tela.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.

## Parecidos

- [Dobra](estudio-dobra.md): estúdio de design. Título em degraus com imagens dentro das palavras. O trabalho aparece antes da explicação.
- [Focinho](veterinaria-focinho.md): clínica veterinária. O bicho olha para o cursor, fala com o dono e a ficha tem cara de brinquedo.
- [Mordida](lanchonete-mordida.md): lanchonete. Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.
- [Caroço](sucos-caroco.md): sucos naturais. A garrafa muda de fruta e a tela inteira muda de cor junto.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
