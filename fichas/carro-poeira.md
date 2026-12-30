# Poeira

Lançamento de utilitário. Página, marca inventada para estudo de design.

O jipe troca de cor na frente do nome e você escolhe o que vai no teto.

- Página viva: https://studio.enriquefernandes.com/modelos/carro-poeira.html
- Código: `modelos/carro-poeira.html`
- English: `fichas/en/carro-poeira.md`

## Cores

- fundo: `#e9dcc3`
- texto: `#26190f`
- marca: `#b8481c`
- detalhe: `#4d6b57`
- superfície: `#dacdb6`

## Letra

Títulos: Archivo larga, peso 900, caixa-alta, corpo: DM Sans, cantos de 4px.

## Seções, em ordem

1. **Nome atrás do produto.** O nome ocupa a tela, o produto fica na frente e trocar a versão muda cor, frase e objeto. "Escolha a cor" Efeito: 18 Nome atrás do produto, com troca de sabor.
2. **Faixas que abrem.** Painéis estreitos em que um abre e os outros recuam. "Onde o asfalto acaba" Efeito: 30 Faixa de fotos que abre.
3. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "Medidas de verdade" Efeito: 63 Ficha em volta do objeto.
4. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Leve o que precisa" Efeito: 58 Monte o seu.
5. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Entrega em agosto" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **30 Faixa de fotos que abre** (`efeitos/30-faixa-de-fotos.html`): flex-grow com transição: a escolhida cresce, as outras viram tiras. O texto entra 0,15 s depois. Funciona com cursor, toque e teclado.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.

## Parecidos

- [Lenha](pizzaria-lenha.md): pizzaria. A pizza gira no centro, troca de sabor e termina em cupom.
- [Vigia](predio-vigia.md): lançamento imobiliário. Torre à noite: cada andar é uma faixa de luz que se abre em apartamento.
- [Caroço](sucos-caroco.md): sucos naturais. A garrafa muda de fruta e a tela inteira muda de cor junto.
- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
