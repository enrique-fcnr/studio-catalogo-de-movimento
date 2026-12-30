# Caroço

Sucos naturais. Página, marca inventada para estudo de design.

A garrafa muda de fruta e a tela inteira muda de cor junto.

- Página viva: https://studio.enriquefernandes.com/modelos/sucos-caroco.html
- Código: `modelos/sucos-caroco.html`
- English: `fichas/en/sucos-caroco.md`

## Cores

- fundo: `#fff5e0`
- texto: `#23150d`
- marca: `#ff7a1a`
- detalhe: `#3f9b4b`
- superfície: `#efe4d0`

## Letra

Títulos: DM Sans 900, corpo: DM Sans, cantos de 28px.

## Seções, em ordem

1. **Nome atrás do produto.** O nome ocupa a tela, o produto fica na frente e trocar a versão muda cor, frase e objeto. "Escolha a fruta" Efeito: 18 Nome atrás do produto, com troca de sabor.
2. **Tambor de palavras.** Palavras giram num cilindro ao lado de uma frase fixa. "Contém" Efeito: 61 Tambor de imagens.
3. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Uma garrafa por dentro" Efeito: 63 Ficha em volta do objeto.
4. **Rota no mapa.** O trajeto se desenha e acende cada parada. "Do pé ao portão" Efeito: 10 Linha que se desenha e guia.
5. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Engradado da semana" Efeito: 58 Monte o seu.
6. **Peças que caem.** Objetos caem, batem e podem ser jogados. "Cuidado com o caroço" Efeito: 43 Peças que caem e se empilham.

## Efeitos

- **10 Linha que se desenha e guia** (`efeitos/10-linha-que-desenha.html`): stroke-dashoffset segue a rolagem, com um ponto na ponta achado por getPointAtLength. Os cartões acordam quando o ponto passa.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **43 Peças que caem e se empilham** (`efeitos/43-pecas-que-caem.html`): Física de círculos escrita à mão, em 40 linhas: gravidade, choque e atrito. Cada peça pode ser pega e jogada. Para quando tudo assenta, para não gastar bateria.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.
- **61 Tambor de imagens** (`efeitos/61-tambor-de-imagens.html`): Doze painéis em CSS 3D, cada um girado em 30 graus e afastado do eixo. A rolagem faz duas coisas: inclina o tambor de 80 para 0 graus e o gira. As costas usam a mesma imagem escurecida.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Cuia](acai-cuia.md): açaiteria. A tigela gira no meio da página e recebe o que você escolher por cima.
- [Lenha](pizzaria-lenha.md): pizzaria. A pizza gira no centro, troca de sabor e termina em cupom.
- [Poeira](carro-poeira.md): lançamento de utilitário. O jipe troca de cor na frente do nome e você escolhe o que vai no teto.
- [Glacê](confeitaria-glace.md): confeitaria. Doces viram adesivos que fogem do cursor, e a caixa se enche a cada clique.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
