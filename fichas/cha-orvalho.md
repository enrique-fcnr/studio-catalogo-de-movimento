# Orvalho

Chá gelado. Página, marca inventada para estudo de design.

A lata cai sobre o nome e os ingredientes giram em volta dela.

- Página viva: https://studio.enriquefernandes.com/modelos/cha-orvalho.html
- Código: `modelos/cha-orvalho.html`
- English: `fichas/en/cha-orvalho.md`

## Cores

- fundo: `#eef7e6`
- texto: `#123524`
- marca: `#2f9e5b`
- detalhe: `#f2c14e`
- superfície: `#dee8d7`

## Letra

Títulos: Archivo peso 900, corpo: DM Sans, cantos de 26px.

## Seções, em ordem

1. **Objeto que esmaga o nome.** O produto cai, amassa o nome e a cor explode a partir da batida. Efeito: 51 Objeto que cai e esmaga o nome.
2. **Itens em órbita.** Itens giram em dois anéis em volta do principal. "O que entra" Efeito: 60 Itens em órbita.
3. **Carrossel com foco.** O cartão do meio fica nítido e os vizinhos, desfocados. "Três latas" Efeito: 62 Carrossel com foco.
4. **Texto que acende.** A frase acende letra por letra, com imagens pequenas no meio do texto. Efeito: 01 Texto que acende.
5. **Régua com embalo.** Arrastar a régua muda o valor e refaz a conta. "Quantas latas para o fim de semana?" Efeito: 29 Régua com embalo.
6. **Paisagem no fim.** O nome nasce atrás do morro, com a chamada no céu. "Beba antes do sol" Efeito: 12 Painel que nasce atrás do morro, 16 Rodapé com o nome gigante.

## Efeitos

- **01 Texto que acende** (`efeitos/01-texto-acende.html`): Cada letra vai de 16% a 100% de opacidade numa janela curta da rolagem; umas 14 letras estão em transição ao mesmo tempo.
- **12 Painel que nasce atrás do morro** (`efeitos/12-painel-atras-do-morro.html`): Quatro camadas com velocidades diferentes. O painel fica entre o morro do fundo e o da frente e sobe mais rápido que os dois.
- **16 Rodapé com o nome gigante** (`efeitos/16-rodape-gigante.html`): O rodapé fica preso embaixo da página e aparece quando a última seção sobe. O nome é medido e ajustado para ocupar 100% da largura; as letras sobem de trás de um corte.
- **29 Régua com embalo** (`efeitos/29-regua.html`): A régua corre sob uma agulha parada. Ao soltar, segue no embalo e encaixa no traço mais perto. O campo de verdade é um range escondido, então teclado e leitor de tela funcionam.
- **51 Objeto que cai e esmaga o nome** (`efeitos/51-objeto-esmaga-nome.html`): O objeto cai por gravidade simples. No choque, a altura das letras vira 55% e volta com mola, a partir da linha de base, e a tela treme 8 px. A mesma mola serve para os dois.
- **60 Itens em órbita** (`efeitos/60-orbita-de-itens.html`): Os itens andam em elipses inclinadas. O seno do ângulo decide tamanho, brilho e z-index, o que dá a sensação de passar por trás. Sob o cursor a órbita freia até quase parar.
- **62 Carrossel com foco** (`efeitos/62-carrossel-com-foco.html`): A distância até o centro vira desfoque, tamanho e opacidade. A faixa de cartões tem scroll-snap de verdade, então o dedo, a roda do mouse e as setas funcionam sem código extra.

## Parecidos

- [Correnteza](automacao-correnteza.md): automação com ia. Luz em movimento no fundo, frase que acende e serviços em órbita de um só fluxo.
- [Verniz](esmalteria-verniz.md): esmalteria. Leque de cores que abre na mão e um vidro de esmalte para cada humor.
- [Eclipse](observatorio-eclipse.md): observatório astronômico. O cursor é a lua: por onde passa, o dia vira noite.
- [Bolota](petshop-bolota.md): pet shop. A bola cai, amassa o nome da marca e a loja aparece logo depois.

Caminhos a partir da raiz do catálogo: https://studio.enriquefernandes.com/
