# Lenha

Pizzaria. Página, marca inventada para estudo de design.

A pizza gira no centro, troca de sabor e termina em cupom.

- Página viva: https://studio.enriquefernandes.com/modelos/pizzaria-lenha.html
- Código: `modelos/pizzaria-lenha.html`
- English: `fichas/en/pizzaria-lenha.md`

## Cores

- fundo: `#f6ead6`
- texto: `#2a120c`
- marca: `#d23a1e`
- detalhe: `#f0b23c`
- superfície: `#e7dac7`

## Letra

Títulos: Archivo peso 900, corpo: DM Sans, cantos de 0px.

## Seções, em ordem

1. **Nome atrás do produto.** O nome ocupa a tela, o produto fica na frente e trocar a versão muda cor, frase e objeto. "Escolha o sabor" Efeito: 18 Nome atrás do produto, com troca de sabor.
2. **Ficha em volta do objeto.** O objeto gira de leve no centro e os dados ficam ligados a ele. "O que sustenta a fatia" Efeito: 63 Ficha em volta do objeto.
3. **Mesma cena por trás.** A cena fica parada enquanto os textos passam. Efeito: 14 Mesma cena por trás de tudo.
4. **Monte o seu.** Cada clique coloca um item na caixa e soma o preço. "Oito fatias, você decide" Efeito: 58 Monte o seu.
5. **Cupom que imprime.** Um cupom sai da impressora linha a linha. "A conta de uma sexta" Efeito: 65 Cupom que destaca.
6. **Nome gigante no fim.** O nome fecha a página de ponta a ponta. "Guarde a borda" Efeito: 16 Rodapé com o nome gigante.

## Efeitos

- **14 Mesma cena por trás de tudo** (`efeitos/14-janela-fixa.html`): O fundo é fixo. Cada seção é uma folha com um furo: a sombra gigante do furo pinta a folha em volta. Funciona no iPhone, diferente de background-attachment.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **18 Nome atrás do produto, com troca de sabor** (`efeitos/18-nome-atras.html`): Três camadas: nome gigante, produto, detalhes. A cada variação mudam fundo, cor do produto e nome; as letras entram esticadas de baixo, e o produto dá um giro curto.
- **58 Monte o seu** (`efeitos/58-monte-o-seu.html`): O desenho lê três variáveis de CSS (cor de cima, do meio, da base). Cada escolha troca uma variável, a peça mexida dá um pulo e o preço rola até o novo valor. As opções são botões de verdade, com aria-pressed.
- **63 Ficha em volta do objeto** (`efeitos/63-ficha-em-volta.html`): As linhas são um SVG redesenhado a partir da posição real do texto e do ponto, então nunca desencontram. Passar por um dado (ou pela peça) acende o par e apaga os outros.
- **65 Cupom que destaca** (`efeitos/65-cupom-que-destaca.html`): O canhoto gira em torno do último ponto do picote enquanto é puxado. Passou de 90 px, solta e cai; antes disso, volta. O recorte do picote é uma máscara de círculos. Enter também destaca.

## Parecidos

- [Poeira](carro-poeira.md): lançamento de utilitário. O jipe troca de cor na frente do nome e você escolhe o que vai no teto.
- [Caroço](sucos-caroco.md): sucos naturais. A garrafa muda de fruta e a tela inteira muda de cor junto.
- [Torque](carro-torque.md): carro esportivo. O carro fica na frente do nome e troca de cor; os números correm como hodômetro.
- [Hashi](japones-hashi.md): restaurante japonês. Pratos com preço por cor: você pega até seis e a conta soma sozinha.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
