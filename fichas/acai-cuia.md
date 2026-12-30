# Cuia

Açaiteria. Página, marca inventada para estudo de design.

A tigela gira no meio da página e recebe o que você escolher por cima.

- Página viva: https://studio.enriquefernandes.com/modelos/acai-cuia.html
- Código: `modelos/acai-cuia.html`
- English: `fichas/en/acai-cuia.md`

## Cores

- fundo: `#3a0f3d`
- texto: `#ffeef7`
- marca: `#ffcf3a`
- detalhe: `#e0457b`
- superfície: `#4b1850`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 30px.

## Seções, em ordem

1. **Adesivos que fogem.** Objetos recortados como adesivo flutuam e se afastam do cursor. "Roxo até a última colherada" Efeito: 48 Adesivos que fogem do cursor.
2. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Do que é feita" Efeito: 63 Ficha em volta do objeto.
3. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Por cima" Efeito: 58 Monte o seu.
4. **Planos.** Preços lado a lado, com troca entre mensal e anual. "Tamanho da fome"
5. **Tambor de palavras.** Palavras giram num cilindro ao lado de uma frase fixa. "Combina com" Efeito: 61 Tambor de imagens.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "A última colher é minha" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **48 Adesivos que fogem do cursor** (`efeitos/48-adesivos-que-fogem.html`): Cada adesivo guarda a posição de origem e é empurrado para longe do cursor, com força que cai com a distância; uma mola o traz de volta. A borda branca é drop-shadow repetido, então serve para qualquer desenho com fundo transparente.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.
- **61 Tambor de imagens** (`efeitos/61-tambor-de-imagens.html`): Doze painéis em CSS 3D, cada um girado em 30 graus e afastado do eixo. A rolagem faz duas coisas: inclina o tambor de 80 para 0 graus e o gira. As costas usam a mesma imagem escurecida.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Caroço](sucos-caroco.md): sucos naturais. A garrafa muda de fruta e a tela inteira muda de cor junto.
- [Glacê](confeitaria-glace.md): confeitaria. Doces viram adesivos que fogem do cursor, e a caixa se enche a cada clique.
- [Mordida](lanchonete-mordida.md): lanchonete. Adesivos de comida que fogem do cursor, papel rasgado e um combo que se monta.
- [Giz](escola-giz.md): escola. Lousa preta, cores de giz e cadernos que se empilham.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
